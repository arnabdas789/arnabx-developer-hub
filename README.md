# ArnabX Developer Hub

A community-driven open-source directory of useful developer resources.

Discover and contribute tools for AI, APIs, automation, security, and web development.

## Resource Categories

| Category        | Database                       | Resources |
| --------------- | ------------------------------ | --------: |
| AI Tools        | resources/ai-tools.json        |         7 |
| API Tools       | resources/api-tools.json       |         4 |
| Automation      | resources/automation.json      |         4 |
| Security        | resources/security.json        |         4 |
| Web Development | resources/web-development.json |         4 |

**Total: 23 curated resources.**

## Resource Format

Every resource uses this JSON structure:

    {
      "name": "Example Tool",
      "url": "https://example.com",
      "description": "A useful developer tool.",
      "category": "AI Tools"
    }

## Installation

    npm ci

## Validation

    npm run validate
    npm run validate:links

## Formatting

    npm run format
    npm run format:check

## Contributing

1. Fork this repository.
2. Create a feature branch.
3. Add a resource to the appropriate JSON database.
4. Run the validation commands.
5. Submit a Pull Request.

Read [CONTRIBUTING.md](CONTRIBUTING.md) for complete guidelines.

## Automated Checks

GitHub Actions validates resource data and checks resource links on pushes and Pull Requests.

## License

MIT License. See [LICENSE](LICENSE).

---
⭐ **Star this repository** if you find it helpful! Explore **60+ free browser developer tools** at **[Arnab Das's Tools Hub](https://arnabdas789.github.io/arnabdas789/tools.html)** or follow **[@arnabdas789](https://github.com/arnabdas789)**.
