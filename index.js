import "dotenv/config";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

import typeDefs from "./schema.js";
import resolvers from "./resolvers.js";

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, { listen: { port: 4000 } });
console.log(`Server ready at ${url}`);

/* 
Query to Run

query  {
  getSeries {
    data {
      id
      name
      startDtae
      endDate
      odi
      t20
      test
      squads
      matches
    }
  }
}



query {
  allMatches {
    statusCode
    statusMessage
    data {
      id
      name
      matchType
      status
      venue
      date
      dateTimeGMT
      teams
      series_id
      fantasyEnabled
      score {
        team
        inning
        runs
        wickets
        overs
      }
    }
  }
}




*/
