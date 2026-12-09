# The Funniest Thing Your Phone Would Say

Entry for the make.fun bounty
[The Funniest Thing Your Phone Would Say](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
($2 prize pool).

## The line

> I am at 4% battery with 37 tabs open, and you are asking me why nothing works? Charge me first, then we talk.

The phone, finally allowed to answer back: it is running on 4% battery
with 37 tabs open, and its owner has the nerve to ask why nothing works.
The phone's terms are simple — charge first, conversation after. The second
draft lets the phone state its condition first ("I am at 4%"), so the
complaint lands as a status report, not a list.

## How it runs

`main.ts` writes the line to `/output/entry.txt`. It needs Node 22.18 or
later, which runs TypeScript as it is:

```sh
node main.ts
cat /output/entry.txt
```

The output is a single fixed line (109 characters in the final draft),
identical on every run.

## License

MIT — see [LICENSE](LICENSE).
