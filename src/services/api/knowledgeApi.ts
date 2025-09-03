import { BaseResponse, KnowledgeItem } from "../../types/types";
import { baseApi } from "./baseApi";

export const knowledgeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    addKnowledgeItem: builder.mutation<BaseResponse, { file: File }>({
      query: (data) => ({
        url: "/knowledge/",
        method: "POST",
        body: data,
      }),
    }),
    getKnowledgeItems: builder.query<BaseResponse<KnowledgeItem[]>, void>({
      query: () => ({
        url: "/knowledge",
        method: "GET",
      }),
    }),
  }),
  overrideExisting: false,
});

export const { useAddKnowledgeItemMutation, useGetKnowledgeItemsQuery } =
  knowledgeApi;
