import { t } from '@lingui/core/macro';
import { Trans } from '@lingui/react/macro';
import { Alert, Modal, Stack } from '@mantine/core';

import { BarcodeInput } from './BarcodeInput';

type TransferTargetScanModalProps = {
  opened: boolean;
  onClose: () => void;
  onScan: (barcode: string) => void;
  error?: string;
  targetLabel?: string | null;
  targetLocation?: number | null;
};

export function TransferTargetScanModal({
  opened,
  onClose,
  onScan,
  error,
  targetLabel,
  targetLocation
}: Readonly<TransferTargetScanModalProps>) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={t`Scan Target Location`}
      size='lg'
    >
      <Stack gap='xs'>
        <Alert color='blue' title={t`Scan a stock location barcode`}>
          <Trans>Use a location barcode to prefill the transfer target.</Trans>
        </Alert>
        {targetLocation && (
          <Alert color='green' title={t`Current target location`}>
            {targetLabel ?? targetLocation}
          </Alert>
        )}
        <BarcodeInput
          onScan={onScan}
          error={error}
          actionText={t`Use location`}
        />
      </Stack>
    </Modal>
  );
}
