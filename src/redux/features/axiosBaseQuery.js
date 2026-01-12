import axios from "axios";
export const axiosBaseQuery =
  ({ baseUrl, prepareHeaders }) =>
  async ({ url, method, data, params }, { getState }) => {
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
