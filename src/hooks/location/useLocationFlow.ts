import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { POPULAR_AREA_IDS, SUGGESTED_AREA_IDS } from '../../content/areas';
import { LocationError, locationService } from '../../services/locationService';
import { useLocationStore } from '../../store/locationStore';
import { Area, LocationErrorReason } from '../../types/location';
import { findArea, nearestArea, searchAreas } from '../../utils/geo';

export type LocationFlowMode = 'firstTime' | 'change';
export type LocationStep = 'prompt' | 'locating' | 'confirm' | 'search';
export type AreaBadge = { areaId: string; label: string };

const MAX_OPTIONS = 3;

const toAreas = (ids: string[]) =>
  ids.map(findArea).filter((area): area is Area => Boolean(area));

const uniqueAreas = (areas: (Area | undefined)[]) => {
  const seen = new Set<string>();
  return areas.filter((area): area is Area => {
    if (!area || seen.has(area.id)) return false;
    seen.add(area.id);
    return true;
  });
};

export function useLocationFlow(
  mode: LocationFlowMode,
  onConfirmed: (area: Area) => void,
) {
  const currentAreaId = useLocationStore(s => s.areaId);
  const recentAreaIds = useLocationStore(s => s.recentAreaIds);
  const hasSeenPrimer = useLocationStore(s => s.hasSeenPermissionPrimer);
  const setArea = useLocationStore(s => s.setArea);
  const markPrimerSeen = useLocationStore(s => s.markPermissionPrimerSeen);

  const [step, setStep] = useState<LocationStep>(
    mode === 'change' ? 'confirm' : 'prompt',
  );
  const [previousStep, setPreviousStep] = useState<LocationStep>(step);
  const [pendingAreaId, setPendingAreaId] = useState(currentAreaId);
  // Leads the option list; only search and detection move it, so tapping an
  // option never reorders the list under the finger.
  const [leadAreaId, setLeadAreaId] = useState(currentAreaId);
  const [badge, setBadge] = useState<AreaBadge | null>(
    mode === 'change' && currentAreaId
      ? { areaId: currentAreaId, label: 'Selected' }
      : null,
  );
  const [errorReason, setErrorReason] = useState<LocationErrorReason | null>(
    null,
  );
  const [isPrimerVisible, setIsPrimerVisible] = useState(false);
  const [query, setQuery] = useState('');

  const isMounted = useRef(true);
  useEffect(
    () => () => {
      isMounted.current = false;
    },
    [],
  );

  const options = useMemo(
    () =>
      uniqueAreas([
        findArea(leadAreaId),
        ...toAreas(recentAreaIds),
        ...toAreas(SUGGESTED_AREA_IDS),
      ]).slice(0, MAX_OPTIONS),
    [leadAreaId, recentAreaIds],
  );

  const recentAreas = useMemo(() => toAreas(recentAreaIds), [recentAreaIds]);
  const popularAreas = useMemo(() => toAreas(POPULAR_AREA_IDS), []);
  const searchResults = useMemo(() => searchAreas(query), [query]);

  const goTo = useCallback(
    (next: LocationStep) => {
      setPreviousStep(step);
      setStep(next);
    },
    [step],
  );

  const detect = useCallback(async () => {
    goTo('locating');
    setErrorReason(null);
    try {
      const position = await locationService.getCurrentPosition();
      if (!isMounted.current) return;
      const area = nearestArea(position);
      setPendingAreaId(area.id);
      setLeadAreaId(area.id);
      setBadge({ areaId: area.id, label: 'Detected' });
    } catch (error) {
      if (!isMounted.current) return;
      setErrorReason(
        error instanceof LocationError ? error.reason : 'unavailable',
      );
      setPendingAreaId(id => id ?? options[0]?.id ?? null);
    }
    setStep('confirm');
  }, [goTo, options]);

  const requestCurrentLocation = useCallback(() => {
    if (hasSeenPrimer) {
      detect();
      return;
    }
    setIsPrimerVisible(true);
  }, [detect, hasSeenPrimer]);

  const allowFromPrimer = useCallback(() => {
    markPrimerSeen();
    setIsPrimerVisible(false);
    detect();
  }, [detect, markPrimerSeen]);

  const dismissPrimer = useCallback(() => {
    markPrimerSeen();
    setIsPrimerVisible(false);
  }, [markPrimerSeen]);

  const openSearch = useCallback(() => {
    setQuery('');
    goTo('search');
  }, [goTo]);

  const closeSearch = useCallback(() => setStep(previousStep), [previousStep]);

  const pickArea = useCallback((areaId: string) => {
    setPendingAreaId(areaId);
    setLeadAreaId(areaId);
    setBadge(null);
    setErrorReason(null);
    setStep('confirm');
  }, []);

  const confirm = useCallback(() => {
    const area = findArea(pendingAreaId);
    if (!area) return;
    setArea(area.id);
    onConfirmed(area);
  }, [onConfirmed, pendingAreaId, setArea]);

  const isShowingSavedArea =
    mode === 'change' && pendingAreaId === currentAreaId && !errorReason;

  return {
    step,
    pendingAreaId,
    selectArea: setPendingAreaId,
    badge,
    errorReason,
    options,
    hasSavedAreas: recentAreas.length > 0,
    recentAreas,
    popularAreas,
    query,
    setQuery,
    searchResults,
    isPrimerVisible,
    isShowingSavedArea,
    requestCurrentLocation,
    allowFromPrimer,
    dismissPrimer,
    openSearch,
    closeSearch,
    pickArea,
    confirm,
    openSettings: locationService.openSettings,
  };
}
