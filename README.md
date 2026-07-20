# Pokédex REPL

An interactive command-line Pokédex built with TypeScript and powered by
[PokéAPI](https://pokeapi.co/). Browse location areas, discover Pokémon, try to
catch them, and inspect the collection you build during the current session.

## Features

- Browse PokéAPI location areas 20 at a time
- Explore an area to see which Pokémon can appear there
- Catch Pokémon with odds based on their base experience
- Inspect the stats and types of caught Pokémon
- Cache API responses for five minutes
- Keep a session-based collection of caught Pokémon

## Prerequisites

- [Node.js](https://nodejs.org/) 22.15.0
- npm
- An internet connection for PokéAPI requests

If you use [nvm](https://github.com/nvm-sh/nvm), the repository's `.nvmrc`
selects the expected Node.js version:

```sh
nvm use
```

## Getting Started

Install dependencies, compile the TypeScript source, and start the application:

```sh
npm install
npm run build
npm start
```

For development, compile and start the application with one command:

```sh
npm run dev
```

The application opens an interactive prompt:

```text
Pokedex >
```

## Commands

| Command | Description |
| --- | --- |
| `help` | Display all available commands |
| `map` | Display the next 20 location-area names |
| `mapb` | Display the previous 20 location-area names |
| `explore <location-area>` | List the Pokémon that can be encountered in an area |
| `catch <pokemon>` | Attempt to catch a Pokémon and add it to your Pokédex |
| `inspect <pokemon>` | Show the details of a Pokémon you have caught |
| `pokedex` | List all Pokémon you have caught |
| `exit` | Close the application |

Pokémon and location-area names use PokéAPI's lowercase, hyphenated identifiers,
such as `pikachu` and `canalave-city-area`.

## Example Session

```text
Pokedex > map
canalave-city-area
eterna-city-area
pastoria-city-area
...
Pokedex > explore canalave-city-area
Exploring canalave-city-area
Found Pokemon:
 - tentacool
 - tentacruel
...
Pokedex > catch tentacool
Throwing a Pokeball at tentacool...
tentacool was caught!
Pokedex > inspect tentacool
Name: tentacool
...
Pokedex > pokedex
Your Pokedex:
 - tentacool
```

Catch results are random, so your output may differ from the example.

## How It Works

The application runs as a readline-based REPL. Each command is registered with a
name, description, and asynchronous callback that operates on shared application
state. The PokéAPI client fetches location and Pokémon data and stores responses
in an in-memory cache for five minutes.

Catch probability decreases as a Pokémon's base experience increases, with a
small randomized adjustment on each attempt. Successfully caught Pokémon are
stored in the in-memory Pokédex.

All application state—including caught Pokémon, map pagination, and cached
responses—is lost when the process exits.

## Development

Compile the project without starting it:

```sh
npm run build
```

Run the Vitest test suite:

```sh
npm test
```

Generate a coverage report:

```sh
npm run test:coverage
```

## Acknowledgments

Pokémon data is provided by [PokéAPI](https://pokeapi.co/).

## License

This package is declared under the ISC license.
