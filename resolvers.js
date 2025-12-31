import axios from "axios";

const resolvers = {
  Query: {
    getSeries: async (_, args) => {
      const offset = args.offset || 0;

      try {
        const response = await axios.get("https://api.cricapi.com/v1/series", {
          params: {
            apikey: process.env.CRICKET_API_KEY,
            offset: offset,
          },
        });

        if (response.data.status !== "success") {
          throw new Error(response.data.reason);
        }

        return {
          statusCode: response.status,
          statusMessage: "Success",
          data: response.data.data,
        };
      } catch (error) {
        return {
          statusCode: "400",
          statusMessage: error.message,
          data: [],
        };
      }
    },

    allMatches: async (_, args) => {
      try {
        const offset = args.offset || 0;

        const response = await axios.get("https://api.cricapi.com/v1/matches", {
          params: {
            apikey: process.env.CRICKET_API_KEY,
            offset: offset,
          },
        });

        console.log("API RESPONSE====>", response.data.data);

        return {
          statusCode: response.status,
          statusMessage: "Success",
          data: response.data.data.map((match) => ({
            id: match.id,
            name: match.name,
            matchType: match.matchType,
            score: match.score || [],
            status: match.status,
            venue: match.venue,
            date: match.date,
            dateTimeGMT: match.dateTimeGMT,
            teams: match.teams,
            series_id: match.series_id,
            fantasyEnabled: match.fantasyEnabled,
          })),
        };
      } catch (error) {
        return {
          statusCode: "400",
          statusMessage: error.message,
          data: [],
        };
      }
    },
  },
};

export default resolvers;
