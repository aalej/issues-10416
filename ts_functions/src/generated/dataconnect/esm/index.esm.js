import { validateAdminArgs } from 'firebase-admin/data-connect';

export const InvitationStatus = {
  PENDING: "PENDING",
  ACCEPTED: "ACCEPTED",
  EXPIRED: "EXPIRED",
}

export const connectorConfig = {
  connector: 'default',
  serviceId: 'test-dc-2',
  location: 'us-central1'
};

export function getInvitationByToken(dcOrVarsOrOptions, varsOrOptions, options) {
  const { dc: dcInstance, vars: inputVars, options: inputOpts} = validateAdminArgs(connectorConfig, dcOrVarsOrOptions, varsOrOptions, options, true, true);
  dcInstance.useGen(true);
  return dcInstance.executeQuery('GetInvitationByToken', inputVars, inputOpts);
}

