import { ConnectorConfig, DataConnect, OperationOptions, ExecuteOperationResponse } from 'firebase-admin/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;

export enum InvitationStatus {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED",
  EXPIRED = "EXPIRED",
}

export interface GetInvitationByTokenData {
  invitations: ({
    id: UUIDString;
    email: string;
    status: InvitationStatus;
    expiresAt: TimestampString;
    createdAt: TimestampString;
  } & Invitation_Key)[];
}

export interface GetInvitationByTokenVariables {
  token: string;
}

export interface Invitation_Key {
  id: UUIDString;
  __typename?: 'Invitation_Key';
}

/** Generated Node Admin SDK operation action function for the 'GetInvitationByToken' Query. Allow users to execute without passing in DataConnect. */
export function getInvitationByToken(dc: DataConnect, vars: GetInvitationByTokenVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetInvitationByTokenData>>;
/** Generated Node Admin SDK operation action function for the 'GetInvitationByToken' Query. Allow users to pass in custom DataConnect instances. */
export function getInvitationByToken(vars: GetInvitationByTokenVariables, options?: OperationOptions): Promise<ExecuteOperationResponse<GetInvitationByTokenData>>;

