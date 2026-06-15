"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { JoinUsSelectOption } from "@/components/JoinUsSelect";

interface LocationOption {
  name: string;
  iso2: string;
}

function sortByName<T extends { name: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.name.localeCompare(b.name));
}

function dedupeBy<T>(items: T[], keyFn: (item: T) => string): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

type CountriesModule = typeof import("@countrystatecity/countries-browser");

let countriesModulePromise: Promise<CountriesModule> | null = null;
let cachedCountryOptions: LocationOption[] | null = null;
const statesCache = new Map<string, LocationOption[]>();
const citiesCache = new Map<string, string[]>();

function loadCountriesModule(): Promise<CountriesModule> {
  if (!countriesModulePromise) {
    countriesModulePromise = import("@countrystatecity/countries-browser");
  }
  return countriesModulePromise;
}

async function fetchCountryOptions(): Promise<LocationOption[]> {
  if (cachedCountryOptions) return cachedCountryOptions;

  const module = await loadCountriesModule();
  const countries = await module.getCountries();
  const sorted = sortByName(
    dedupeBy(
      countries.map((country) => ({
        name: country.name,
        iso2: country.iso2,
      })),
      (country) => country.iso2,
    ),
  );
  cachedCountryOptions = sorted;
  return sorted;
}

async function fetchStateOptions(countryIso2: string): Promise<LocationOption[]> {
  const cached = statesCache.get(countryIso2);
  if (cached) return cached;

  const module = await loadCountriesModule();
  const states = await module.getStatesOfCountry(countryIso2);
  const sorted = sortByName(
    dedupeBy(
      states.map((state) => ({
        name: state.name,
        iso2: state.iso2,
      })),
      (state) => state.name,
    ),
  );
  statesCache.set(countryIso2, sorted);
  return sorted;
}

async function fetchCityOptions(
  countryIso2: string,
  stateIso2: string,
): Promise<string[]> {
  const cacheKey = `${countryIso2}:${stateIso2}`;
  const cached = citiesCache.get(cacheKey);
  if (cached) return cached;

  const module = await loadCountriesModule();
  const cities = await module.getCitiesOfState(countryIso2, stateIso2);
  const sorted = sortByName(
    dedupeBy(
      cities.map((city) => ({ name: city.name })),
      (city) => city.name,
    ),
  ).map((city) => city.name);
  citiesCache.set(cacheKey, sorted);
  return sorted;
}

function getCountryIso2FromCache(countryName: string): string | undefined {
  return cachedCountryOptions?.find((country) => country.name === countryName)
    ?.iso2;
}

export function useJoinUsLocations(
  selectedCountry: string,
  selectedState: string,
  enabled = true,
) {
  const [countryOptions, setCountryOptions] = useState<LocationOption[]>(
    () => cachedCountryOptions ?? [],
  );
  const [stateOptions, setStateOptions] = useState<LocationOption[]>([]);
  const [cityOptions, setCityOptions] = useState<string[]>([]);
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  const [countriesError, setCountriesError] = useState<string | null>(null);
  const [statesError, setStatesError] = useState<string | null>(null);
  const [citiesError, setCitiesError] = useState<string | null>(null);
  const [citiesLoaded, setCitiesLoaded] = useState(false);
  const countriesRequestId = useRef(0);
  const statesRequestId = useRef(0);
  const citiesRequestId = useRef(0);

  const countryIsoByName = useMemo(
    () => new Map(countryOptions.map((country) => [country.name, country.iso2])),
    [countryOptions],
  );

  const stateIsoByName = useMemo(
    () => new Map(stateOptions.map((state) => [state.name, state.iso2])),
    [stateOptions],
  );

  const resolveCountryIso2 = useCallback(
    (countryName: string): string | undefined =>
      countryIsoByName.get(countryName) ?? getCountryIso2FromCache(countryName),
    [countryIsoByName],
  );

  const loadCountries = useCallback((): boolean => {
    if (cachedCountryOptions) {
      setCountryOptions(cachedCountryOptions);
      setCountriesError(null);
      return true;
    }

    if (loadingCountries) return false;

    const requestId = ++countriesRequestId.current;
    setLoadingCountries(true);
    setCountriesError(null);

    fetchCountryOptions()
      .then((countries) => {
        if (requestId !== countriesRequestId.current) return;
        setCountryOptions(countries);
      })
      .catch(() => {
        if (requestId !== countriesRequestId.current) return;
        setCountriesError(
          "Unable to load countries. Please refresh and try again.",
        );
      })
      .finally(() => {
        if (requestId === countriesRequestId.current) {
          setLoadingCountries(false);
        }
      });

    return false;
  }, [loadingCountries]);

  const loadStates = useCallback((): boolean => {
    if (!selectedCountry) return false;

    const countryIso2 = resolveCountryIso2(selectedCountry);
    if (!countryIso2) return false;

    const cachedStates = statesCache.get(countryIso2);
    if (cachedStates) {
      setStateOptions(cachedStates);
      setStatesError(null);
      return true;
    }

    if (loadingStates) return false;

    const requestId = ++statesRequestId.current;
    setLoadingStates(true);
    setStatesError(null);
    setStateOptions([]);

    fetchStateOptions(countryIso2)
      .then((states) => {
        if (requestId !== statesRequestId.current) return;
        setStateOptions(states);
      })
      .catch(() => {
        if (requestId !== statesRequestId.current) return;
        setStatesError(
          "Unable to load states. Please select the country again.",
        );
      })
      .finally(() => {
        if (requestId === statesRequestId.current) {
          setLoadingStates(false);
        }
      });

    return false;
  }, [loadingStates, resolveCountryIso2, selectedCountry]);

  const loadCities = useCallback((): boolean => {
    if (!selectedCountry || !selectedState) return false;

    const countryIso2 = resolveCountryIso2(selectedCountry);
    const stateIso2 =
      stateIsoByName.get(selectedState)
      ?? statesCache
        .get(countryIso2 ?? "")
        ?.find((state) => state.name === selectedState)
        ?.iso2;

    if (!countryIso2 || !stateIso2) return false;

    const cacheKey = `${countryIso2}:${stateIso2}`;
    const cachedCities = citiesCache.get(cacheKey);
    if (cachedCities) {
      setCityOptions(cachedCities);
      setCitiesError(null);
      setCitiesLoaded(true);
      return true;
    }

    if (loadingCities) return false;

    const requestId = ++citiesRequestId.current;
    setLoadingCities(true);
    setCitiesError(null);
    setCityOptions([]);
    setCitiesLoaded(false);

    fetchCityOptions(countryIso2, stateIso2)
      .then((cities) => {
        if (requestId !== citiesRequestId.current) return;
        setCityOptions(cities);
        setCitiesLoaded(true);
      })
      .catch(() => {
        if (requestId !== citiesRequestId.current) return;
        setCitiesError(
          "Unable to load cities. Please select the state again.",
        );
      })
      .finally(() => {
        if (requestId === citiesRequestId.current) {
          setLoadingCities(false);
        }
      });

    return false;
  }, [
    loadingCities,
    resolveCountryIso2,
    selectedCountry,
    selectedState,
    stateIsoByName,
  ]);

  useEffect(() => {
    if (!enabled) return;

    if (!selectedCountry) {
      setStateOptions([]);
      setStatesError(null);
      setLoadingStates(false);
      statesRequestId.current += 1;
      return;
    }

    const countryIso2 = resolveCountryIso2(selectedCountry);
    if (!countryIso2) {
      setStateOptions([]);
      return;
    }

    const cachedStates = statesCache.get(countryIso2);
    if (cachedStates) {
      setStateOptions(cachedStates);
      setStatesError(null);
    } else {
      setStateOptions([]);
    }
  }, [enabled, selectedCountry, resolveCountryIso2]);

  useEffect(() => {
    if (!enabled) return;

    if (!selectedCountry || !selectedState) {
      setCityOptions([]);
      setCitiesError(null);
      setCitiesLoaded(false);
      setLoadingCities(false);
      citiesRequestId.current += 1;
      return;
    }

    const countryIso2 = resolveCountryIso2(selectedCountry);
    const stateIso2 =
      stateIsoByName.get(selectedState)
      ?? statesCache
        .get(countryIso2 ?? "")
        ?.find((state) => state.name === selectedState)
        ?.iso2;

    if (!countryIso2 || !stateIso2) {
      setCityOptions([]);
      setCitiesLoaded(false);
      return;
    }

    const cacheKey = `${countryIso2}:${stateIso2}`;
    const cachedCities = citiesCache.get(cacheKey);
    if (cachedCities) {
      setCityOptions(cachedCities);
      setCitiesError(null);
      setCitiesLoaded(true);
    } else {
      setCityOptions([]);
      setCitiesLoaded(false);
    }
  }, [enabled, selectedCountry, selectedState, resolveCountryIso2, stateIsoByName]);

  const cachedCitiesForSelection = useMemo(() => {
    if (!selectedCountry || !selectedState) return undefined;

    const countryIso2 = resolveCountryIso2(selectedCountry);
    const stateIso2 =
      stateIsoByName.get(selectedState)
      ?? statesCache
        .get(countryIso2 ?? "")
        ?.find((state) => state.name === selectedState)
        ?.iso2;

    if (!countryIso2 || !stateIso2) return undefined;
    return citiesCache.get(`${countryIso2}:${stateIso2}`);
  }, [selectedCountry, selectedState, resolveCountryIso2, stateIsoByName]);

  const hasNoCities =
    !!selectedState
    && !loadingCities
    && !citiesError
    && (
      (cachedCitiesForSelection !== undefined
        && cachedCitiesForSelection.length === 0)
      || (citiesLoaded && cityOptions.length === 0)
    );

  const countrySelectOptions = useMemo<JoinUsSelectOption[]>(
    () =>
      countryOptions.map((country) => ({
        value: country.name,
        label: country.name,
      })),
    [countryOptions],
  );

  const stateSelectOptions = useMemo<JoinUsSelectOption[]>(
    () =>
      stateOptions.map((state) => ({
        value: state.name,
        label: state.name,
        key: state.iso2,
      })),
    [stateOptions],
  );

  const citySelectOptions = useMemo<JoinUsSelectOption[]>(
    () =>
      cityOptions.map((city) => ({
        value: city,
        label: city,
        key: city,
      })),
    [cityOptions],
  );

  const getCountryIso2 = useCallback(
    (countryName: string): string | undefined => resolveCountryIso2(countryName),
    [resolveCountryIso2],
  );

  return {
    countrySelectOptions,
    stateSelectOptions,
    citySelectOptions,
    loadingCountries,
    loadingStates,
    loadingCities,
    countriesError,
    statesError,
    citiesError,
    getCountryIso2,
    loadCountries,
    loadStates,
    loadCities,
    hasNoCities,
  };
};
