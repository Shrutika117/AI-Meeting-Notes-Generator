const fallbackModel = process.env.ANTHROPIC_FALLBACK_MODEL || "claude-3-haiku-20240307";

const systemPrompt = `You are an expert meeting notes assistant.
Convert the user's raw meeting transcript into a valid JSON object only.

Return no markdown, no code fences, no commentary, and no preamble.

The JSON object must contain exactly these four keys:
{
  "summary": "A 2-3 sentence paragraph capturing the meeting purpose, participants, and key outcomes.",
  "actions": [
    "Each action item as one string, including owner name and deadline if mentioned."
  ],
  "decisions": "A newline-separated bullet-point list of all confirmed or agreed decisions.",
  "email": "Subject: ...\\n\\nProfessional follow-up email body for attendees."
}

Rules:
- Include every task someone committed to during the meeting.
- Include owner names and deadlines when the transcript mentions them.
- Do not invent owners, deadlines, decisions, or attendees.
- If no action items are present, return an empty actions array.
- If no decisions are present, return an empty decisions string.
- The summary must be 2-3 sentences.
- The email must start with a Subject: line, then a blank line, then the body.
- Output valid JSON only.`;

async function handleGenerateRequest(req, res) {
  if (req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed." });
    return;
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey || apiKey === "your_anthropic_api_key_here") {
    sendJson(res, 500, {
      error: "ANTHROPIC_API_KEY is not configured. Add it to your environment or .env file."
    });
    return;
  }

  try {
    const body = await readJsonBody(req);
    const transcript = String(body.transcript || "").trim();

    if (!transcript) {
      sendJson(res, 400, { error: "Please paste a meeting transcript before generating notes." });
      return;
    }

    const preferredModel = process.env.ANTHROPIC_MODEL || fallbackModel;
    const result = await generateWithFallback(apiKey, transcript, preferredModel);

    sendJson(res, 200, result);
  } catch (error) {
    handleApiError(res, error);
  }
}

async function handleModelDiagnosticsRequest(req, res) {
  if (req.method !== "GET") {
    sendJson(res, 405, { error: "Method not allowed." });
    return;
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey || apiKey === "your_anthropic_api_key_here") {
    sendJson(res, 500, {
      error: "ANTHROPIC_API_KEY is not configured. Add it to your environment or .env file.",
      category: "missing_api_key"
    });
    return;
  }

  try {
    const diagnostics = await fetchAnthropicModels(apiKey);

    if (!diagnostics.ok) {
      logAnthropicError("models-list", diagnostics);
      sendJson(res, diagnostics.status, {
        error: diagnostics.message,
        category: diagnostics.category,
        status: diagnostics.status,
        requestId: diagnostics.requestId,
        guidance: getAnthropicGuidance(diagnostics)
      });
      return;
    }

    const modelIds = diagnostics.models.map((model) => model.id);
    console.log("Anthropic available models:", modelIds);

    sendJson(res, 200, {
      ok: true,
      models: diagnostics.models,
      modelIds,
      preferredModel: process.env.ANTHROPIC_MODEL || fallbackModel,
      fallbackModel
    });
  } catch (error) {
    handleApiError(res, error);
  }
}

async function generateWithFallback(apiKey, transcript, preferredModel) {
  const preferredResult = await callAnthropic(apiKey, transcript, preferredModel);

  if (preferredResult.ok) {
    return {
      raw: preferredResult.raw,
      model: preferredModel,
      fallbackUsed: false
    };
  }

  logAnthropicError(preferredModel, preferredResult);

  if (preferredModel !== fallbackModel && isModelUnavailable(preferredResult)) {
    console.warn(`Anthropic model unavailable: ${preferredModel}. Falling back to ${fallbackModel}.`);
    const fallbackResult = await callAnthropic(apiKey, transcript, fallbackModel);

    if (fallbackResult.ok) {
      return {
        raw: fallbackResult.raw,
        model: fallbackModel,
        fallbackUsed: true,
        preferredModel
      };
    }

    logAnthropicError(fallbackModel, fallbackResult);

    if (isModelUnavailable(fallbackResult)) {
      const availableModel = await findFirstAvailableModel(apiKey, [preferredModel, fallbackModel]);

      if (availableModel) {
        console.warn(`Fallback model unavailable: ${fallbackModel}. Using available account model ${availableModel}.`);
        const availableResult = await callAnthropic(apiKey, transcript, availableModel);

        if (availableResult.ok) {
          return {
            raw: availableResult.raw,
            model: availableModel,
            fallbackUsed: true,
            preferredModel,
            configuredFallbackModel: fallbackModel
          };
        }

        logAnthropicError(availableModel, availableResult);
      }
    }

    throw new AnthropicRequestError(
      fallbackResult.status,
      `Claude API request failed for fallback model ${fallbackModel}: ${fallbackResult.message}`
    );
  }

  throw new AnthropicRequestError(
    preferredResult.status,
    `Claude API request failed for model ${preferredModel}: ${preferredResult.message}`
  );
}

async function findFirstAvailableModel(apiKey, excludedModels) {
  const diagnostics = await fetchAnthropicModels(apiKey);

  if (!diagnostics.ok) {
    logAnthropicError("models-list", diagnostics);
    return null;
  }

  const excluded = new Set(excludedModels);
  const modelIds = sortAvailableModelIds(diagnostics.models.map((model) => model.id).filter(Boolean));
  console.log("Anthropic available models:", modelIds);

  return modelIds.find((modelId) => !excluded.has(modelId)) || null;
}

function sortAvailableModelIds(modelIds) {
  const score = (modelId) => {
    if (modelId.includes("sonnet")) {
      return 0;
    }

    if (modelId.includes("haiku")) {
      return 1;
    }

    if (modelId.includes("opus")) {
      return 2;
    }

    return 3;
  };

  return [...modelIds].sort((left, right) => score(left) - score(right));
}

async function callAnthropic(apiKey, transcript, model) {
  const requestBody = {
    model,
    max_tokens: 1600,
    temperature: 0.2,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content: `Meeting transcript:\n\n${transcript}`
      }
    ]
  };

  console.log("Anthropic request payload:");
  console.log(JSON.stringify(requestBody, null, 2));

  const anthropicResponse = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "anthropic-version": "2023-06-01",
      "x-api-key": apiKey
    },
    body: JSON.stringify(requestBody)
  });

  const responseText = await anthropicResponse.text();

  if (!anthropicResponse.ok) {
    const parsedError = parseAnthropicError(responseText);
    return {
      ok: false,
      status: anthropicResponse.status,
      message: parsedError.message,
      errorType: parsedError.type,
      requestId: parsedError.requestId,
      category: classifyAnthropicError(anthropicResponse.status, parsedError, model),
      responseText
    };
  }

  let data;
  try {
    data = JSON.parse(responseText);
  } catch {
    return {
      ok: false,
      status: 502,
      message: "Claude API returned an unreadable response.",
      category: "invalid_api_response",
      responseText
    };
  }

  const text = data.content
    ?.filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("\n")
    .trim();

  if (!text) {
    return {
      ok: false,
      status: 502,
      message: "Claude API response did not include text content.",
      category: "invalid_api_response",
      responseText
    };
  }

  return {
    ok: true,
    raw: text
  };
}

async function fetchAnthropicModels(apiKey) {
  const response = await fetch("https://api.anthropic.com/v1/models", {
    method: "GET",
    headers: {
      "content-type": "application/json",
      "anthropic-version": "2023-06-01",
      "x-api-key": apiKey
    }
  });

  const responseText = await response.text();

  if (!response.ok) {
    const parsedError = parseAnthropicError(responseText);
    return {
      ok: false,
      status: response.status,
      message: parsedError.message,
      errorType: parsedError.type,
      requestId: parsedError.requestId,
      category: classifyAnthropicError(response.status, parsedError, "models-list"),
      responseText
    };
  }

  try {
    const parsed = JSON.parse(responseText);
    return {
      ok: true,
      models: Array.isArray(parsed.data) ? parsed.data : [],
      responseText
    };
  } catch {
    return {
      ok: false,
      status: 502,
      message: "Anthropic models endpoint returned an unreadable response.",
      category: "invalid_api_response",
      responseText
    };
  }
}

function parseAnthropicError(responseText) {
  try {
    const parsed = JSON.parse(responseText);
    return {
      type: parsed.error?.type || parsed.type || "unknown_error",
      message: parsed.error?.message || parsed.error?.type || "Claude API request failed.",
      requestId: parsed.request_id || null
    };
  } catch {
    return {
      type: "unparseable_error",
      message: responseText ? responseText.slice(0, 300) : "Claude API request failed with an empty response.",
      requestId: null
    };
  }
}

function isModelUnavailable(result) {
  const message = String(result.message || "").toLowerCase();
  return result.category === "model_access_denied"
    || result.category === "model_not_found"
    || result.status === 404
    || (message.includes("model") && message.includes("not"));
}

function classifyAnthropicError(status, parsedError, model) {
  const type = String(parsedError.type || "").toLowerCase();
  const message = String(parsedError.message || "").toLowerCase();

  if (status === 401 || type === "authentication_error") {
    return "invalid_api_key";
  }

  if (status === 403 || type === "permission_error") {
    if (message.includes("workspace") || message.includes("organization")) {
      return "workspace_restriction";
    }

    if (message.includes("billing") || message.includes("credit") || message.includes("activate")) {
      return "api_activation_or_billing_required";
    }

    return "permission_denied";
  }

  if (status === 404 || type === "not_found_error") {
    if (model === "models-list") {
      return "api_activation_or_workspace_issue";
    }

    if (message.includes("model")) {
      return "model_access_denied";
    }

    return "not_found";
  }

  if (status === 429 || type === "rate_limit_error") {
    return "rate_limited";
  }

  if (status >= 500) {
    return "anthropic_service_error";
  }

  return "anthropic_request_error";
}

function getAnthropicGuidance(result) {
  switch (result.category) {
    case "invalid_api_key":
      return "The API key was rejected. Create or copy a valid key from the Anthropic Console and update ANTHROPIC_API_KEY.";
    case "workspace_restriction":
      return "The key is valid but this workspace or organization is restricted from the requested Anthropic resource.";
    case "api_activation_or_billing_required":
    case "api_activation_or_workspace_issue":
      return "The API account may need billing, credits, workspace activation, or API access enabled before models are available.";
    case "model_access_denied":
    case "model_not_found":
      return "The key reached Anthropic, but this account cannot access the requested model. Check available models with this diagnostics route.";
    case "permission_denied":
      return "The key does not have permission for this resource. Check workspace permissions and API access.";
    case "rate_limited":
      return "The account is rate limited. Wait and retry, or check account limits.";
    default:
      return "Review the Anthropic response body and request_id, then check Console account access and billing.";
  }
}

function logAnthropicError(model, result) {
  console.error("Anthropic request failed", {
    model,
    status: result.status,
    type: result.errorType,
    category: result.category,
    requestId: result.requestId,
    message: result.message
  });
  console.error("Anthropic response.status:", result.status);
  console.error("Anthropic full response body:", result.responseText || "");
}

function handleApiError(res, error) {
  console.error(error);
  const status = error instanceof AnthropicRequestError ? error.status : 500;
  const message = error instanceof AnthropicRequestError
    ? error.message
    : error?.cause?.code === "EACCES"
    ? "Network access to Anthropic was blocked by this environment."
    : "Unexpected server error while contacting the AI service.";

  sendJson(res, status, { error: message });
}

function readJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return Promise.resolve(req.body);
  }

  if (typeof req.body === "string") {
    try {
      return Promise.resolve(req.body ? JSON.parse(req.body) : {});
    } catch {
      return Promise.reject(new Error("Invalid JSON request body."));
    }
  }

  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        req.destroy();
        reject(new Error("Request body too large."));
      }
    });

    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON request body."));
      }
    });

    req.on("error", reject);
  });
}

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
}

class AnthropicRequestError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "AnthropicRequestError";
    this.status = status || 502;
  }
}

module.exports = {
  handleGenerateRequest,
  handleModelDiagnosticsRequest
};
