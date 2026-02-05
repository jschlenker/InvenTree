import { t } from '@lingui/core/macro';
import { useCallback, useState } from 'react';

import { ApiEndpoints } from '@lib/enums/ApiEndpoints';
import { ModelType } from '@lib/enums/ModelType';
import { apiUrl } from '@lib/functions/Api';
import { api } from '../App';
import { showApiErrorMessage } from '../functions/notifications';

type TransferTargetScanOptions = {
  onResolved?: (locationId: number) => void;
};

export function useTransferTargetScan(options: TransferTargetScanOptions = {}) {
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [scanError, setScanError] = useState<string | undefined>(undefined);
  const [targetLocation, setTargetLocation] = useState<number | null>(null);
  const [targetLabel, setTargetLabel] = useState<string | null>(null);

  const openModal = useCallback(() => {
    setScanError(undefined);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  const clearTarget = useCallback(() => {
    setTargetLocation(null);
    setTargetLabel(null);
  }, []);

  const scanBarcode = useCallback(
    (barcode: string) => {
      setScanError(undefined);

      api
        .post(apiUrl(ApiEndpoints.barcode), { barcode: barcode })
        .then((response) => {
          const data = response?.data ?? {};
          const locationPk = data[ModelType.stocklocation]?.pk;

          if (!locationPk) {
            setScanError(t`Barcode does not match a stock location`);
            return;
          }

          setTargetLocation(locationPk);
          setModalOpen(false);
          options.onResolved?.(locationPk);

          api
            .get(apiUrl(ApiEndpoints.stock_location_list, locationPk))
            .then((locationResponse) => {
              setTargetLabel(
                locationResponse?.data?.name ?? `#${locationPk}`
              );
            })
            .catch(() => {
              setTargetLabel(`#${locationPk}`);
            });
        })
        .catch((error) => {
          showApiErrorMessage({
            error: error,
            message: t`Failed to scan barcode`,
            title: t`Scan Error`,
            field: 'error'
          });

          setScanError(t`Failed to scan barcode`);
        });
    },
    [options]
  );

  return {
    modalOpen,
    openModal,
    closeModal,
    scanError,
    scanBarcode,
    targetLocation,
    targetLabel,
    clearTarget
  };
}
