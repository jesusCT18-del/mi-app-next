"use client";
import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";
import { swaggerSpec } from "./swagger";

export default function ApiDocs() {
  return <SwaggerUI spec={swaggerSpec} />;
}
