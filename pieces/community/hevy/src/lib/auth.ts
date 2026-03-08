import { PieceAuth } from '@activepieces/pieces-framework';

export const hevyAuth = PieceAuth.SecretText({
  displayName: 'API Key',
  description:
    'Your Hevy API key (requires Hevy PRO). Get it from https://hevy.com/settings?developer',
  required: true,
});
