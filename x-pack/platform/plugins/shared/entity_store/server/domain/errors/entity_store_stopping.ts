/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

export class EntityStoreStoppingError extends Error {
  constructor() {
    super('Entity store plugin is stopping');
    this.name = 'EntityStoreStoppingError';
  }
}

/** True when the signal was aborted by the plugin's `stop()`, not by Task Manager. */
export const isEntityStoreStopping = (signal?: AbortSignal): boolean =>
  signal?.aborted === true && signal.reason instanceof EntityStoreStoppingError;
