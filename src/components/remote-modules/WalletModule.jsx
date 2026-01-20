import { createRemoteModule } from './createRemoteModule';

export const WalletModule = createRemoteModule(
  () => import('remote_app/Wallet'),
  'Wallet'
);
