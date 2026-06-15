import { Messenger } from '@metamask/messenger';
import type { TransactionControllerMessenger } from '@metamask/transaction-controller';
import { TransactionController } from '@metamask/transaction-controller';

import type {
  DefaultActions,
  DefaultEvents,
  RootMessenger,
} from '../../defaults';
import type { InitializationConfiguration } from '../../types';

const TRANSACTION_CONTROLLER_EXTERNAL_ACTIONS = [
  'AccountsController:getSelectedAccount',
  'AccountsController:getState',
  'ApprovalController:addRequest',
  'GasFeeController:fetchGasFeeEstimates',
  'KeyringController:getState',
  'KeyringController:signEip7702Authorization',
  'KeyringController:signTransaction',
  'NetworkController:findNetworkClientIdByChainId',
  'NetworkController:getEIP1559Compatibility',
  'NetworkController:getNetworkClientById',
  'NetworkController:getNetworkClientRegistry',
  'NetworkController:getState',
  'RemoteFeatureFlagController:getState',
] as const;

const TRANSACTION_CONTROLLER_EXTERNAL_EVENTS = [
  'AccountActivityService:transactionUpdated',
  'NetworkController:stateChange',
] as const;

export type { TransactionControllerInstanceOptions } from './types';

export const transactionController: InitializationConfiguration<
  TransactionController,
  TransactionControllerMessenger
> = {
  name: 'TransactionController',
  init: ({ state, messenger, options }) => {
    return new TransactionController({
      ...options,
      disableSwaps: options.disableSwaps ?? false,
      hooks: options.hooks ?? {},
      messenger,
      state,
    });
  },
  getMessenger: (parent) => {
    const messenger = new Messenger<
      'TransactionController',
      DefaultActions,
      DefaultEvents,
      RootMessenger<DefaultActions, DefaultEvents>
    >({
      namespace: 'TransactionController',
      parent,
    });

    parent.delegate({
      messenger,
      actions: [...TRANSACTION_CONTROLLER_EXTERNAL_ACTIONS],
      events: [...TRANSACTION_CONTROLLER_EXTERNAL_EVENTS],
    });

    return messenger as unknown as TransactionControllerMessenger;
  },
};
