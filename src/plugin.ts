import streamDeck, { LogLevel } from "@elgato/streamdeck";

import { Volume } from "./actions/volume";

streamDeck.logger.setLevel(LogLevel.DEBUG);

// Register the actions.
streamDeck.actions.registerAction(new Volume());

// Finally, connect to the Stream Deck.
streamDeck.connect();