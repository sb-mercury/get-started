import { DSSplitButton } from '@/components/ui/ds-split-button';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Icon } from '@/components/ui/icon';
import { faPlus } from '@/icons';

const defaultDropdownContent = (
  <>
    <DropdownMenuItem onSelect={() => {}}>Label</DropdownMenuItem>
    <DropdownMenuItem onSelect={() => {}}>Label</DropdownMenuItem>
  </>
);

export function DSSplitButtonDemo() {
  return (
    <div
      className="flex flex-col gap-6 p-6 rounded-md border"
      style={{ borderColor: "var(--color-border-emphasized)" }}
    >
      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{ color: "var(--ds-text-default)" }}>
          Default
        </h3>
        <div className="flex items-center gap-4 flex-wrap">
          <DSSplitButton
            onPrimaryClick={() => {}}
            dropdownContent={defaultDropdownContent}
          >
            Label
          </DSSplitButton>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{ color: "var(--ds-text-default)" }}>
          With Leading Icon
        </h3>
        <div className="flex items-center gap-4 flex-wrap">
          <DSSplitButton
            leadingIcon={<Icon icon={faPlus} size="small" />}
            onPrimaryClick={() => {}}
            dropdownContent={defaultDropdownContent}
          >
            Label
          </DSSplitButton>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-label-demi" style={{ color: "var(--ds-text-default)" }}>
          Disabled
        </h3>
        <div className="flex items-center gap-4 flex-wrap">
          <DSSplitButton
            disabled
            onPrimaryClick={() => {}}
            dropdownContent={defaultDropdownContent}
          >
            Label
          </DSSplitButton>
          <DSSplitButton
            leadingIcon={<Icon icon={faPlus} size="small" />}
            disabled
            onPrimaryClick={() => {}}
            dropdownContent={defaultDropdownContent}
          >
            Label
          </DSSplitButton>
        </div>
      </div>
    </div>
  );
}
