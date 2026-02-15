import { slugify } from "../../core/sluggify.js";

export function transformConcept(concept) {
    return {
        title: concept.title,
        slug: slugify(concept.title),
        description: concept.content.slice(0, 200),
        content: concept.content
    };
}
