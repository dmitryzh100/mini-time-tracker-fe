"use client";

import { FC } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ProjectFilterProps } from "./interfaces";

export const ProjectFilter: FC<ProjectFilterProps> = (props) => {
  const { projects, selectedProjectId, onSelectProject, isLoading = false } = props;

  const handleValueChange = (value: string): void => {
    if (value === "all") {
      onSelectProject(null);
    } else {
      onSelectProject(parseInt(value, 10));
    }
  };

  return (
    <fieldset className="mb-4" disabled={isLoading}>
      <Label htmlFor="project-filter" className="sr-only">
        Filter by project
      </Label>

      <Select
        value={selectedProjectId?.toString() ?? "all"}
        onValueChange={handleValueChange}
      >
        <SelectTrigger id="project-filter" className="w-full sm:w-[280px]">
          <SelectValue placeholder="Select a project" />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="all">All Projects</SelectItem>

          {projects.map((project) => (
            <SelectItem key={project.id} value={project.id.toString()}>
              {project.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </fieldset>
  );
};
