import axios from "axios";
export const axiosBaseQuery =
  ({ baseUrl, prepareHeaders }) =>
  async ({ url, method, data, params, responseType }, { getState }) => {
    try {
      let headers = {};

      if (prepareHeaders) {
        headers = await prepareHeaders(headers, { getState });
      }

      const result = await axios({
        url: baseUrl + url,
        method,
        data,
        params,
        headers,
        responseType,
        withCredentials: true,
      });

      return { data: result.data };
    } catch (err) {
      return {
        error: {
          status: err.response?.status,
          data: err.response?.data || err.message,
        },
      };
    }
  };
