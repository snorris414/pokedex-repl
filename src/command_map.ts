import { State } from './state.js';

export async function commandMap(state: State) {
  const fetchURL = state.nextLocationsURL ? state.nextLocationsURL : undefined;
  const areaLocations = await state.pokeapi.fetchLocations(fetchURL);
  const locNames = areaLocations.results.map((item) => item.name);
  console.log(locNames.join('\n'));
  state.nextLocationsURL = areaLocations.next;
  state.prevLocationsURL = areaLocations.previous;
}

export async function commandMapB(state: State) {
  const fetchURL = state.prevLocationsURL;
  if (!fetchURL) {
    console.log("you're on the first page");
  }
  else {
    const areaLocations = await state.pokeapi.fetchLocations(fetchURL);
    const locNames = areaLocations.results.map((item) => item.name);
    console.log(locNames.join('\n'));
    state.nextLocationsURL = areaLocations.next;
    state.prevLocationsURL = areaLocations.previous;
  }
}
