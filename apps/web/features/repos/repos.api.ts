import { api } from "@/store/api";





export const reposApi = api.injectEndpoints({
  endpoints:(builder)=> ({
    getRepos: builder.query({
      query: () => '/repos',
      }),
    }),
})


export const { useGetReposQuery } = reposApi;
