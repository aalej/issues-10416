const { validateAdminArgs } = require('firebase-admin/data-connect');

const InvitationStatus = {
  PENDING: "PENDING",
  ACCEPTED: "ACCEPTED",
  EXPIRED: "EXPIRED",
}
exports.InvitationStatus = InvitationStatus;

const connectorConfig = {
  connector: 'default',
  serviceId: 'test-dc-2',
  location: 'us-central1'
};
exports.connectorConfig = connectorConfig;

function getInvitationByToken(dcOrVarsOrOptions, varsOrOptions, options) {
  const { dc: dcInstance, vars: inputVars, options: inputOpts} = validateAdminArgs(connectorConfig, dcOrVarsOrOptions, varsOrOptions, options, true, true);
  dcInstance.useGen(true);
  return dcInstance.executeQuery('GetInvitationByToken', inputVars, inputOpts);
}
exports.getInvitationByToken = getInvitationByToken;

