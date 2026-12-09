import { api } from "@/store/api";


export type DBRepo = {
  id: number
  organisation: string
  name: string
  owner : string
  createdAt: string
  updatedAt : string
}




export const reposApi = api.injectEndpoints({
  endpoints:(builder)=> ({
    getRepos: builder.query<DBRepo[], void>({
      query: () => '/repos',
      providesTags : ["Repos"],
      }),

    }),
})


export const { useGetReposQuery } = reposApi;
