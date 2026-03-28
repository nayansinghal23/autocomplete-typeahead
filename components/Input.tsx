import type { KeyboardEvent } from "react";

interface IInputProps {
  value: string;
  onChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  onKeyDown: (e: KeyboardEvent<HTMLInputElement>) => void;
  listboxId: string;
  expanded: boolean;
  activeOptionId?: string;
}

export default function Input({
  value,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  listboxId,
  expanded,
  activeOptionId,
}: IInputProps) {
  return (
    <input
      type="text"
      role="combobox"
      aria-autocomplete="list"
      aria-controls={listboxId}
      aria-expanded={expanded}
      aria-activedescendant={activeOptionId}
      className="border border-black rounded-md p-2 w-1/3"
      placeholder="Search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={() => onFocus()}
      onBlur={() => onBlur()}
      onKeyDown={onKeyDown}
    />
  );
}
