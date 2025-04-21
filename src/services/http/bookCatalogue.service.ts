import { createManagedAxiosInstance } from "../instances";
import { getBaseURl } from "../../utils/api.utils";
import { buildGeneralApiInstanceConfig } from "../instances";
import { AxiosRequestConfig } from "axios";
import { BookCatalogueResponse } from "../../types/bookCatalogue/GetBooksCatalogue.type";

const bookCatalogueHttpInstance = createManagedAxiosInstance(
  buildGeneralApiInstanceConfig(getBaseURl())
);

const getBookCatalogue = async () => {
  const options: AxiosRequestConfig = {
    url: "/book-catalogue",
    method: "get",
  };

  const response =
    await bookCatalogueHttpInstance.managedRequest<BookCatalogueResponse>(
      options
    );
  return response;
};
