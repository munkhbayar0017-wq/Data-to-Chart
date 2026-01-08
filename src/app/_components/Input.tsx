"use client";

import { useState } from "react";
import { MagicCard } from "../../components/ui/magic-card";
import { SearchIcon } from "lucide-react";
import { Button } from "../../components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import axios from "axios";
import EChartsBar from "./UserChart";

export default function InputComponent() {
  const [value, setValue] = useState<string>("");
  const [xAxisData, setXAxisData] = useState<string[]>([]);
  const [yAxisData, setYAxisData] = useState<number[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  const sendQuestion = async () => {
    try {
      const response = await axios.post("/api/assistants", {
        question: value,
      });
      setXAxisData(response.data.labels);
      setYAxisData(response.data.values);
      console.log("Response from API:", response.data);
    } catch (error) {
      console.error("Error sending question:", error);
    } finally {
      console.log("Successfully!", value);
    }
  };

  return (
    <div>
      <MagicCard className="p-4 w-fit mx-auto mt-8">
        <ButtonGroup>
          <Input
            placeholder="Search..."
            value={value}
            onChange={handleInputChange}
            className="w-100"
          />
          <Button variant="outline" aria-label="Search" onClick={sendQuestion}>
            <SearchIcon />
          </Button>
        </ButtonGroup>
      </MagicCard>
      <EChartsBar xAxisData={xAxisData} yAxisData={yAxisData} />
    </div>
  );
}
