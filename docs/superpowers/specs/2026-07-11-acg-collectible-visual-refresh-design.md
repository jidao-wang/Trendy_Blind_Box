# ACG Collectible Visual Refresh Design

## Goal

Refresh the existing blind box prototype into an ACG collectible shop experience while keeping the current page structure, user flows, and business logic intact.

The product should feel like an online theme blind box store for young ACG and collectible toy users: series shelves, physical box commerce, online opening, collection cabinets, exchange eligibility, and shipping remain clear.

## Direction

Use an "ACG hobby shop + collection card cabinet" direction.

- The platform sells theme blind box series, not only anime products.
- Series may include anime/IP themes, original collectibles, collaborations, seasonal editions, and lifestyle toy themes.
- The visual language should be more energetic and collectible-focused than the current clean SaaS style.
- The interface must still read as ecommerce: price, inventory, purchase, opening quota, shipping, and exchange actions stay obvious.

## Visual System

- Palette: ink black, warm paper, electric cyan, signal pink, capsule yellow, violet, and mint accents.
- Texture: sticker labels, cabinet rails, light grid backgrounds, physical packaging cues, and subtle card shine.
- Shape: keep cards at 8px radius or less, but make them feel like product cards, shelf panels, or collection cards.
- Typography: heavier display headings, compact UI labels, clear body text.
- Rarity language:
  - Basic: mint and clean shelf tag.
  - Advanced: cyan tech card.
  - Rare: yellow foil card.
  - Secret: dark violet hidden-card treatment.

## Page Treatment

- Home: make the hero feel like a featured shelf for a theme blind box drop, with clear direct entry to series and online opening.
- Series list: present each series as a store shelf product block with price, style count, inventory, quota, and collection progress.
- Series detail: retain direct purchase and online opening, but make the style gallery feel like a collectible catalog.
- Online opening: make results feel like sealed supply cards becoming revealed collection cards.
- Cabinet: make it feel like a series-specific display cabinet or card binder, while keeping shipping and exchange actions visible.
- Orders, shipping, rewards, and exchange inherit the same card, badge, and commerce system.

## Scope

This pass may change:

- Global CSS tokens and component styling.
- Page class names and lightweight presentational markup.
- Small labels that clarify theme series, physical shipping, and collection behavior.

This pass must not change:

- Store logic.
- Exchange rules.
- Inventory rules.
- Test expectations for domain behavior.
- Routing structure.

## Success Criteria

- The app no longer looks like a generic SaaS dashboard.
- The design feels young, ACG-adjacent, and collectible-oriented without becoming a game UI.
- Ecommerce information remains easy to scan.
- Desktop and mobile layouts remain usable.
- Existing tests and production build pass.
