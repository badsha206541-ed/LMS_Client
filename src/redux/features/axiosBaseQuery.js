import axios from "axios";
export const axiosBaseQuery =
  ({ baseUrl, prepareHeaders }) =>
  async ({ url, method, data, params }, { getState }) => {
    try {
      let headers = {};
      console.log("Base URL:", baseUrl);
      console.log("prepareHeaders function:", prepareHeaders);

      if (prepareHeaders) {
        headers = await prepareHeaders(headers, { getState });
      }
      console.log("Final headers:", headers);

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
