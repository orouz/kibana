/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0; you may not use this file except in compliance with the Elastic License
 * 2.0.
 */

import { EntityStoreStoppingError, isEntityStoreStopping } from './entity_store_stopping';

describe('isEntityStoreStopping', () => {
  it('is true when the signal was aborted with the stopping error', () => {
    const controller = new AbortController();
    controller.abort(new EntityStoreStoppingError());

    expect(isEntityStoreStopping(controller.signal)).toBe(true);
  });

  it('is false when the signal was aborted for another reason', () => {
    const controller = new AbortController();
    controller.abort();

    expect(isEntityStoreStopping(controller.signal)).toBe(false);
  });

  it('is false when the signal is not aborted or missing', () => {
    expect(isEntityStoreStopping(new AbortController().signal)).toBe(false);
    expect(isEntityStoreStopping(undefined)).toBe(false);
  });
});
