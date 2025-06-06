/**
 * @file transforms.ts
 * @description
 *
 *   From a style perspective, the Connectors Squad prefers `map` / `filter` /
 *   `reduce` semantics over `forEach` and `for` loops. This is because
 *   Connectors should be mutation free, (i.e. we don't write anywhere).
 *
 *   A `Transform` is a stateless function that takes the `props` from the
 *   System of Record (ideally strongly-typed), and transforms it into our
 *   Connector schema.
 *
 *   Using a `Transform` often looks like:
 *
 *   @example
 *
 *     ```js
 *     const items: Item[] = await client.get("/items").json()
 *     const transformed = items.map(Transform);
 *     ```
 *
 * @see https://bitbucket.org/pryoninc/schemas/src/main/schemas/pryon/api/ext/connector/v1alpha1/connector.proto
 */
import * as uuid from "uuid";

import * as pb from "@bufbuild/protobuf";
import {
  ContentItem,
  ContentItemSchema,
} from "@pryon/api-schema-connect/ext/connector/v1alpha1/connector_pb.js";

import {
  ResourceMetadata,
  ResourceMetadataSchema,
} from "@pryon/api-schema-connect/ext/common/v1alpha1/resource_metadata_pb.js";


/**
 * @function TransformMetadata
 * @param props.item from the System of Record for a specific piece of Content
 * @param props.query params from the request
 * @param props.locals cached during middleware on response.
 * @returns {ResourceMetadata}
 */
function TransformMetadata(props: { item, query, locals }): ResourceMetadata {
    return pb.fromJson(ResourceMetadataSchema, {
      uuid: uuid.v4(),
      responseTimeMillis: Date.now() - props.locals.startTimeMs,
    })
}

/**
 * @function TransformContentItem
 * @param props.item from the System of Record for a specific piece of Content
 * @param props.query params from the request
 * @param props.locals cached during middleware on response.
 * @returns {ContentItem} Universal Connector Protocol (UCP) content.
 */
function TransformContentItem(props: { item, query, locals }): ContentItem {
  return pb.fromJson(ContentItemSchema, {
    connectorId: props.locals.connectorId,
    seedSourceLocation: props.query.seedSourceLocation,
    parentId: undefined,
    contentId: undefined,
    sourceLocation: undefined,
    displaySourceLocation: undefined,
    path: undefined,
    version: undefined,
    title: undefined,
    description: "",
    mimeType: undefined,
    fileExtension: undefined,
    createdAt: undefined,
    createdBy: undefined,
    updatedAt: undefined,
    updatedBy: undefined,
    size: undefined,
  })
}

export default {
  TransformContentItem,
  TransformMetadata,
}