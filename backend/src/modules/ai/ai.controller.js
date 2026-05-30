const { buildCreatedResponse, buildSuccessResponse } = require("../../shared/http/response");
const { asyncHandler } = require("../../shared/utils/async-handler");
const { createSession, getSessionTranscript, sendChatMessage } = require("./ai.service");
const {
  validateChatPayload,
  validateCreateSessionPayload,
  validateSessionId,
} = require("./ai.validation");

const createAiSessionController = asyncHandler(async (request, response) => {
  validateCreateSessionPayload(request.body);

  const result = await createSession(request.body, {
    userAgent: request.headers["user-agent"],
    locale: request.headers["accept-language"],
  });

  response.status(201).json(buildCreatedResponse(result, request.id));
});

const getAiSessionController = asyncHandler(async (request, response) => {
  validateSessionId(request.params.sessionId);

  const result = await getSessionTranscript(request.params.sessionId);

  response.json(buildSuccessResponse(result, request.id));
});

const sendAiChatMessageController = asyncHandler(async (request, response) => {
  validateChatPayload(request.body);

  const result = await sendChatMessage(request.body);

  response.json(buildSuccessResponse(result, request.id));
});

module.exports = {
  createAiSessionController,
  getAiSessionController,
  sendAiChatMessageController,
};