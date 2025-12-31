import gql from "graphql-tag";

const typeDefs = gql`
  type Query {
    getSeries(offset: Int): SeriesResponse
    allMatches: MatchesResponse
  }

  type MatchesResponse {
    statusCode: String
    statusMessage: String
    data: [Matches]
  }

  type SeriesResponse {
    statusCode: String
    statusMessage: String
    data: [Series]
  }

  type Series {
    id: String
    name: String
    startDtae: String
    endDate: String
    odi: String
    t20: String
    test: String
    squads: Int
    matches: Int
  }

  type Score {
    team: String
    inning: String
    runs: Int
    wickets: Int
    overs: Float
  }

  type Matches {
    id: String
    name: String
    matchType: String
    score: [Score]
    status: String
    venue: String
    date: String
    dateTimeGMT: String
    teams: [String]
    series_id: String
    fantasyEnabled: Boolean
  }
`;
export default typeDefs;
