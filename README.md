# Friendship Module

A reusable friendship system for content-centric social applications.

## Features

- Friend request / accept / reject
- Pending requests
- Friends list
- Auth-agnostic

## Requirements

- Express
- MySQL
- Auth middleware that sets req.user.id

## Usage

```js
import createFriendshipRouter from "friendship-module";
import { requireAuth } from "./auth.middleware.js";

app.use("/api/friends", createFriendshipRouter(requireAuth));
```
