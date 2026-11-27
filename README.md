# The Moon Finally Answers Back

[![make.fun](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1.svg)](https://make.fun/competitions/u-mang-the-moon-finally-answers-back-781a7ec1)
[![rank](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1/Kopler12/kopler-moon-answers/rank.svg)](https://make.fun/competitions/u-mang-the-moon-finally-answers-back-781a7ec1)
[![reward](https://make.fun/badge/u-mang-the-moon-finally-answers-back-781a7ec1/Kopler12/kopler-moon-answers/reward.svg)](https://make.fun/competitions/u-mang-the-moon-finally-answers-back-781a7ec1)

An entry for the [make.fun bounty "The Moon Finally Answers Back"](https://make.fun/competitions/u-mang-the-moon-finally-answers-back-781a7ec1): one line, in the voice of the Moon, answering at last the wishes, howls, and late-night promises of everyone staring up at it.

## The line

> Four billion years of wishes, howls, and 2 a.m. promises — and not one of you ever wished me a night off. So here's my answer: no. It was always no.

148 characters. Wry, old, a little tired of being wished upon — and the turn lands before the line ends.

## How it works

`main.ts` (Node 22, no dependencies) writes that single line to `/output/entry.txt`:

```sh
node main.ts
```

The sealed scorer checks the file is UTF-8 text of 1 to 240 characters; the house judge then compares it two at a time against the other entries.

## License

MIT — see [LICENSE](LICENSE).
