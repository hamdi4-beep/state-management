# Custom State Management Pattern

A lightweight, educational implementation of component-level state management in React that demonstrates clean separation of concerns without external dependencies.

## Architecture Overview

This codebase implements a custom state management pattern that decouples components from state logic through a layered architecture:

- **Components** - Purely presentational, no knowledge of state structure
- **Hooks** - Semantic interface for accessing state and dispatching actions
- **Dispatchers** - Pure functions that handle state transformations
- **Reducer** - Thin delegation layer that routes actions to dispatchers
- **Provider** - Context wrapper for state distribution

## Key Features

- **Normalized State Structure**: Uses `byId`/`allIds` pattern for efficient lookups and updates
- **Semantic Actions**: Components call domain-specific methods (`itemCreated`, `itemUpdated`) rather than dispatching raw action objects
- **Immutable Updates**: Proper reference preservation to support React's reconciliation
- **Complete Decoupling**: State shape and action implementation can change without touching component code
- **Extensible**: New operations are added by creating dispatchers and exposing them through hooks
