import { useEffect, useState } from "react";
import type { Job } from "../types/Job";
import jobsData from "../data/jobs.json";

interface UseJobParams {
  search: string;
  typeFilter: string | null;
}

export const useJobs = ({ search, typeFilter }: UseJobParams) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setJobs(jobsData as Job[]);
      setLoading(false);
    }, 300);
  }, []);

  const filtered = jobs.filter((job) => {
    const matchesSearch = job.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesType = typeFilter ? job.type === typeFilter : true;
    return matchesSearch && matchesType;
  });

  return { jobs: filtered, isLoading: loading };
};
