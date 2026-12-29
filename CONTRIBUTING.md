# Contributing to ArnabX Developer Hub

Thank you for contributing!

We welcome developers, students, and open-source enthusiasts.

## How to Contribute

1. Fork this repository.
2. Clone your fork.
3. Create a new branch.
4. Add or improve a developer resource.
5. Run the validation commands.
6. Submit a Pull Request.

## Resource Format

Every resource must contain:

    {
      "name": "Example Tool",
      "url": "https://example.com",
      "description": "A useful developer tool.",
      "category": "AI Tools"
    }

## Contribution Guidelines

- Use official website or repository URLs.
- Add resources to the correct JSON category.
- Avoid duplicate URLs.
- Write clear and accurate descriptions.
- Use valid JSON.
- Do not submit malicious or misleading resources.
- Keep Pull Requests focused.

## Run Validation

Install dependencies:

    npm ci

Validate resources:

    npm run validate

Check links:

    npm run validate:links

Check formatting:

    npm run format:check

## Pull Requests

Explain what you changed, which category was affected, and confirm that validation passed.

Thank you for helping improve ArnabX Developer Hub!
