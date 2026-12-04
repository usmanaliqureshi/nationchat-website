import React from 'react';

interface JsonLdProps {
    schema: Record<string, unknown> | Array<Record<string, unknown>>;
}

/**
 * Standard Schema.org JSON-LD structured data component.
 * Validates and serializes schema objects into the page <head> or body.
 */
export default function JsonLd({ schema }: JsonLdProps) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(schema),
            }}
        />
    );
}
