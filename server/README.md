# ⚙️ Backend Server Setup

| 🪜 Step | 🧰 Command                          | 📝 Purpose                                             |
| :-----: | :---------------------------------- | :----------------------------------------------------- |
|   1️⃣   | `bun init`                          | Initialize a new Bun project                           |
|   2️⃣   | `bun add express @types/express`    | Install Express (web framework) + its TypeScript types |
|   3️⃣   | `bun add cors @types/cors`          | Enable Cross-Origin Resource Sharing (CORS)            |
|   4️⃣   | `bun add body-parser`               | Parse incoming JSON/form requests                      |
|   5️⃣   | `bun add axios`                     | HTTP client for making API requests                    |
|   6️⃣   | `bun add @apollo/server graphql`    | Add Apollo GraphQL Server                              |
|   7️⃣   | `bun add @as-integrations/express5` | Integrate Apollo Server with Express v5                |


# 💻 Client Setup

| 🪜 Step | 🧰 Command                       | 📝 Purpose                                                        |
| :-----: | :------------------------------- | :---------------------------------------------------------------- |
|   1️⃣   | `bun create vite@latest client`  | Create a React client using Vite                                  |
|   2️⃣   | `bun add @apollo/client graphql` | Install Apollo Client and GraphQL core                            |
|   3️⃣   | `bun add @apollo/client/react`   | (Optional) React-specific Apollo components like `ApolloProvider` |
|   4️⃣   | `bun add axios`                  | Add Axios for REST or external API calls                          |

