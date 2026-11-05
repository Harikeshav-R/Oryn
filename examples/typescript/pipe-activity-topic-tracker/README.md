![Oryn Pipe Store json](https://github.com/user-attachments/assets/6c074beb-5b0f-4829-8a07-52805a78e80c)

in oryn we have a plugin system called "pipe store" or "pipes"

think of it like this:

oryn data -> your pipe like "AI annotate" or "send to salesforce"

a more dev-friendly explanation:

oryn | AI tag | notion update

or 

oryn | AI tag | slack send report

or 

oryn | fill salesforce

or 

oryn | logs daily

basically it would read, process, annotate, analyse, summarize, send, your data customisable to your desire, effortlessly

### pipe-activity-topic-tracker

this is an experimental, but official pipe, that will use ollama + phi3.5 to track your activities and generate summaries every 1 min 

soon we'll make it easier to search through these summaries but in the meantime you can use it to enrich your data

and AI will be able to provide you more relevant answers about your activities

this is how you run it through the app:

```bash
ollama run phi3.5
```

add the url of this pipe in the input and click "add" and install

`https://github.com/Harikeshav-R/Oryn/tree/main/examples/typescript/pipe-activity-topic-tracker`

wait a few minutes then look at the json file

### tech details

we run deno runtime (a JS/TS engine) within the rust code, which host your pipes, its 99.9% similar to normal JS code

### dev mode

if you're in dev mode you can run the cli like this:

```bash
oryn --pipe https://github.com/Harikeshav-R/Oryn/edit/main/examples/typescript/pipe-activity-topic-tracker/main.js
```

or dev your own pipe:

```bash
oryn --pipe myPipe.js
```

please look at the code, it's 99% normal JS but there are limitations currently:
- you cannot use dependencies (yet)
- untested with typescript (but will make pipes TS first soon)

i recommend you copy paste the current main.js file into AI and ask some changes for whatever you want to do, make sure to run an infinite loop also

get featured in the pipe store:

<img width="1312" alt="Screenshot 2026-11-08 at 17 06 45" src="https://github.com/user-attachments/assets/b6856bf4-2cfd-4888-be11-ee7baae6b84b">

just ask @Harikeshav-R

### what's next for pipes

- use dependencies (like vercel/ai so cool)
- TS
- access to oryn desktop api (e.g. trigger notifications, customise what cursor-like @ are in the chat, etc.)
- easier to publish your pipes (like obsidian store)
- everything frictionless, effortless, and maximize the value you get out of oryn

