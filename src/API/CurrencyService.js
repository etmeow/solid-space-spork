import axios from "axios";

const current_url = new URL(window.location.href);
const params = new URLSearchParams(current_url.search);
const BASE_URL = new URL(
    "http://courva-test.vtkbank.priv:8090/currenciesServer"
);
const OFFICE_NUMBER = params.get("office-number");

export class CurrencyService {
    static async getStageCount() {
        // const url = new URL(BASE_URL);
        // url.pathname += `/get-json-images-data/vertical-stage-count`;
        // url.searchParams.set("office-number", OFFICE_NUMBER);
        // const responce = axios.get(url.toString());

        const responce = 2;

        return responce;
    }
    static async getCurrencyExchangeRatesData() {
        return {
            date: "21.08.2025",
            time: "10:43",
            dopinfo: "dopinfo",
            verticalCurrenciesListSize: 5,
            verticalCurrenciesList: [
                {
                    buyPrice: "80.15",
                    flagImage: "usd.png",
                    verticalPriority: 1,
                    sellPrice: "82.50",
                },
                {
                    buyPrice: "94.15",
                    flagImage: "eu.png",
                    verticalPriority: 2,
                    sellPrice: "94.95",
                },
                {
                    buyPrice: "11.35",
                    flagImage: "cny.png",
                    verticalPriority: 3,
                    sellPrice: "11.55",
                },
                {
                    buyPrice: "21.80",
                    flagImage: "aed.png",
                    verticalPriority: 4,
                    sellPrice: "22.30",
                },
                {
                    buyPrice: "108.05",
                    flagImage: "gbp.png",
                    verticalPriority: 5,
                    sellPrice: "118.00",
                },
            ],
        };
    }
}
