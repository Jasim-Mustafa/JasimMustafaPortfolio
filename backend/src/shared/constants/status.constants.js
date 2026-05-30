const projectStatuses = ["draft", "published", "archived"];
const contactMessageStatuses = ["new", "read", "replied", "archived"];
const aiSessionModes = ["chat", "workflow", "demo"];
const aiSessionStatuses = ["active", "completed", "expired", "failed"];
const workflowRunStatuses = ["queued", "running", "completed", "failed", "cancelled"];
const workflowStepStatuses = ["queued", "running", "completed", "failed", "skipped"];
const toolExecutionStatuses = ["queued", "running", "completed", "failed"];

module.exports = {
  projectStatuses,
  contactMessageStatuses,
  aiSessionModes,
  aiSessionStatuses,
  workflowRunStatuses,
  workflowStepStatuses,
  toolExecutionStatuses,
};