---
layout: docs
title: Docs - Integrations
description: "Generate Mermaid diagrams with AppMap Navie. Download, edit, and share with your team and other tools across your company."
integrations: true
name: Mermaid
step: 4
redirect_from: [/docs/integrations/mermaid]
---

# Mermaid

Within AppMap Navie the `@diagram` command prefix focuses the AI response to generate Mermaid compatible diagrams.  [Mermaid](https://mermaid.js.org/) is an open source diagramming and charting utility with wide support across tools such as GitHub, Atlassian, and more.  Use the `@diagram` command, and Navie will create and render a Mermaid compatible diagram within the Navie chat window.  You can open this diagram in the [Mermaid Live Editor](https://mermaid.live), copy the Mermaid Definitions to your clipboard, save to disk, or expand a full window view.  Save the Mermaid diagram into any supported tool such as GitHub Issues, Atlassian Confluence, and more. 

## Example Questions

```
@diagram the functional steps involved when a new user registers for the service.
```
  
<img alt="Sequence diagram Navie" class="video-screenshot" src="/assets/img/product/sequence-diagram-navie.webp"/> 
 
```
@diagram the entity relationships between products and other important data objects.
```

<img alt="Entity relationship Navie" class="video-screenshot" src="/assets/img/product/entity-relationship-navie.webp"/> 

```
@diagram using a flow chart how product sales tax is calculated.
```

<img alt="Flow chart Navie" class="video-screenshot" src="/assets/img/product/flow-chart-navie.webp"/> 

```
@diagram create a detailed class map of the users, stores, products and other associated classes used
```

<img alt="Class map Navie" class="video-screenshot" src="/assets/img/product/class-map-navie.webp"/> 

## Example Diagram Projects

Below are a series of open source projects you can use to try out the `@diagram` feature using 
prebuilt AppMap data in a sample project. Simply clone one of the following projects, open 
into your code editor with the AppMap extension installed, and ask Navie to generate diagrams.

- [Sample Python Project](https://github.com/land-of-apps/python-diagram-example/blob/master/README.md)
- [Sample Ruby Project](https://github.com/land-of-apps/rails-diagram-example/blob/main/README.md)
- [Sample Node (MERN) Project](https://github.com/land-of-apps/mern-diagram-example/blob/master/README.md)
- [Sample Java Spring Project](https://github.com/land-of-apps/waltz/blob/demo/diagram-examples/demo/diagram-demo.md)