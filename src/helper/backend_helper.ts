import { APIClient } from "./api_helper";
import * as url from "./url_helpter";

const api = new APIClient();

// Login Method
export const postJwtLogin = (data, headers) =>
  api.create(url.POST_LOGIN, data, headers);

export const createOutcome = (data, headers) =>
  api.create(url.CREATE_OUTCOME, data, headers);

export const getAllOutcomes = () => api.get(url.GET_ALL_OUTCOMES, {});

