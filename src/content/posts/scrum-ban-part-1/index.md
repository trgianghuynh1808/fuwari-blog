---
title: "Scrumban Process - Part 1: Introduction"
published: 2026-11-01
description: What is Scrumban? And why is it becoming a trend...
image: ./scrum-ban.jpg
tags:
  - Scrumban
  - Development Process
category: Project Management
draft: false
---

:::note[Series]
I split this series into several parts so it's easier to read at a relaxed pace. The series includes:

- [Part 1: Introducing the elements of Scrumban.](/posts/scrum-ban-part-1/)
- [Part 2: The Scrumban workflow and the factors that can affect how it runs.](/posts/scrum-ban-part-2/)
  :::

> I used to be a Scrum Master for a small team (~5 people). While running it, I realized that the familiar development models like Kanban, Waterfall, Scrum... didn't quite fit us.\
> Take **Scrum**, for example:
>
> - The team was small, yet Scrum asks for all of its roles: Scrum Master, Product Owner, Development Team. The result was overlapping roles (everyone had to carry several hats).
> - It was hard to pick the right Sprint length: too short and we didn't have the resources to finish a feature properly, too long and it no longer fit the Continuous Delivery mindset.
> - Scrum's meetings (Daily, Start Sprint, End Sprint, Retrospective) take quite a lot of time. Their purpose is transparency, but for a small team that can easily be done in a lighter way, without so many meetings.

## So what is Scrumban?

Scrumban combines the best parts of Scrum and Kanban into a hybrid project management framework (you can get a quick overview from the banner of this post).

### <u>A. What it inherits from Scrum</u>

- **Sprint:**
  - <u>With Scrum:</u> a Sprint lasts _2-4 weeks_, depending on the size of the Sprint goal.
  - <u>With Scrumban:</u> the Sprint (or Iteration) is shorter _(2 weeks)_. Its length is fixed, and no extra tickets are pushed in before the current ones are done, so the Continuous Delivery goal stays intact.
- **Daily Standup:** under 10 minutes. The whole team revolves around 3 questions: What did I finish? What am I working on? Is anything blocking me?
- **Sprint Planning:** together we set the Sprint goal and pick the amount of tickets that fits the Sprint's length.
  - <u>With Scrum:</u> planning is used to estimate the time the goal needs, and then to choose a suitable Sprint length.
  - <u>With Scrumban:</u> planning is about deciding how many tickets can be finished within one Iteration of fixed length. \
    _=> Estimates become more accurate, because we only plan within a small enough window of time._
- **Roles (optional):** Scrumban doesn't split people into many roles. Usually there is just the Development Team and a Project Manager (optional). The Project Manager helps keep the goals close to the real needs of the project.
- **Retrospective (optional):** it is usually held at the end of every Sprint. From my own experience, at that frequency we only manage to fix small, scattered problems. In software development the core issues mostly come from people, and people can't change overnight. Personally, I'd suggest once every 2-3 Sprints as a gentler pace.

### <u>B. What it inherits from Kanban</u>

- **Kanban board:** Scrumban inherits Kanban's Visualize Work, which lays out the workflow as states that are easier to picture (not purely technical ones).
- **Pull system:** the number of tickets placed on the board fits the team's capacity, rather than pulling in as many as possible just to fill it up.

:::important
_To me, whether a team keeps its workload under control and whether the development process runs smoothly depends a great deal on the mindset of the person who coordinates (the Scrum Master in Scrum, the Project Manager in Scrumban). \
Besides deciding what to do in this Sprint, the coordinator needs to understand the difficulties the team is facing, the context of the Sprint and the constant changes along the way, so they can act at the right moment._\
**_The coordinator's mission is to keep things running as smoothly as possible and to ease the pressure on everyone involved._**
:::

- **Work-in-progress (WIP) limit**: set a limit on the number of tickets at each stage. Kanban visualizes the production process, so each ticket state is handled by one role. When too many tickets pile up on one role, it creates a bottleneck, and in the long run it also affects the mental health of the members.

- **Continuous workflow**: with Scrum, tickets must be finished within the Sprint, while Scrumban lets the process keep flowing. That means at the end of a Sprint, not every ticket has to reach the final step. A few tickets may still be waiting to be delivered in the next Sprint...

- **Focus on cycle time**: Kanban's goal isn't to finish as many tickets as possible, nor to chase targets, but to optimize cycle time (the time from when a ticket is planned until it is delivered). Put simply, it's about smoothing out every step of the process. When that happens, the goals come more easily, and the pressure to execute eases too.

### <u>C. Overview</u>

| Type                    | Scrum                                                                  | Kanban                                                        | Scrumban                                                                                              |
| ----------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **Approach**            | Strict                                                                 | Flexible and relaxed                                          | Balanced                                                                                              |
| **Roles**               | Defined roles: Product Owner, Scrum Master, Development Team           | No predefined roles, but many teams have a Project Manager    | No predefined roles, but there is usually a Project Manager                                           |
| **Cycle/time**          | Fixed Sprint, usually 2-4 weeks                                        | Continuous workflow with no fixed cycle                       | Short work cycles called Iterations, at most 2 weeks                                                  |
| **Work management**     | Push system: work is assigned to members                               | Pull system: members choose their own work                    | Pull & push system: the Project Manager pushes work into the To-Do column, and members pull from there |
| **Performance metric**  | Velocity                                                               | Cycle time                                                    | Average cycle time                                                                                    |

> In [Part 2](/posts/scrum-ban-part-2/)
> I'll share how to run Scrumban, the things to watch out for when adopting it, and the pros and cons of this process. See you then, I'll have a cup of tea ready ^^~ ☕
