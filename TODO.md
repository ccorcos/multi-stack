whats the goal here afterall?
- I want to develop the database/ui alongside the application but be able to remove it and reuse it elsewhere
- I want to create multiple "apps" and "servers' reusing logic while also being able to pull it out.

-> What I'm thinking now is that...
All this multi-package stuff is useless
- you intend to publish all of these packages
- you don't want mangle your typescript types between node and dom everywhere.
Otherwise,
- if you're using npm, all the package dependencies aren't enforced because its all global. pnpm fixes this but if you're not publishing, then who cares?
- if you don't want independent build systems for each project, you may as well just use separate folders.





vite with clear screen.
typecheck and test before build, no need fo tsc
noEmit everywhere for tsc. in the tsconfig


philosophy... ship your tooling with it!
deploying is git pull, npm i, build, and run!
why not skip the build step to the extent that you can...

PHP style -- its just a bunch of files. typescript maximalist.
Serving the client




    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"


write a playwright test.
document commands.