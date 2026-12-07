import { requestExpandedMode } from '@devvit/web/client';

document.getElementById('launch').addEventListener('click', (event) => {
  requestExpandedMode(event, 'game');
});
