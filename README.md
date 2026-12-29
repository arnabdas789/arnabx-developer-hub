# ArnabX Developer Hub

A community-driven open-source directory of useful developer resources.

Discover and contribute AI tools, API platforms, automation utilities, security resources, and web development tools.

## Categories

- AI Tools: `resources/ai-tools.json`
- API Tools: `resources/api-tools.json`
- Automation: `resources/automation.json`
- Security: `resources/security.json`
- Web Development: `resources/web-development.json`

## Add a Resource

Add an object to the appropriate JSON file:

    {
      "name": "Example Tool",
      "url": "https://example.com",
      "description": "A useful developer tool.",
      "category": "AI Tools"
    }

Use official URLs, meaningful descriptions, valid JSON, and avoid duplicates.

## Installation

    npm ci

## Validation

    npm run validate
    npm run validate:links

## Formatting

    npm run format
    npm run format:check

## Contributing

Fork the repository, create a branch, add your resource, run validation, and submit a Pull Request.

Read CONTRIBUTING.md for contribution guidelines.

## Automated Checks

GitHub Actions validates resource data and checks resource links on pushes and Pull Requests.

## License

MIT License. See LICENSE.
