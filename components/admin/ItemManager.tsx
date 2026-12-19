"use client";

import { startTransition, useActionState, useEffect, useState, useTransition, type FormEvent } from "react";
import { deleteItemAction, moveItemAction, saveItemAction, type ActionResult } from "@/app/(admin)/admin/actions";
import { AdminSelect } from "@/components/admin/AdminSelect";
import { Drawer } from "@/components/admin/Drawer";
import { useToast } from "@/components/admin/Toast";
import { RemoteImage } from "@/components/ui/RemoteImage";
import { collections, type AnyItem, type CollectionKey, type FieldDef } from "@/lib/admin-config";

const idle: ActionResult = { ok: false };

function ItemForm({ collection, item, onClose }: { collection: CollectionKey; item: AnyItem | null; onClose: () => void }) {
  const def = collections[collection];
  const toast = useToast();
  const [state, action, pending] = useActionState(saveItemAction.bind(null, collection, item?.id ?? ""), idle);
  const [sure, setSure] = useState(false);
  const [removing, startRemoving] = useTransition();

  useEffect(() => {
    if (state.ok) {
      toast(state.message ?? "Saved");
      onClose();
    }
  }, [state, toast, onClose]);

  const value = (f: FieldDef) => (item ? (def.initial ? def.initial(item, f) : String(item[f.name] ?? "")) : f.kind === "select" ? (f.options?.[0] ?? "") : "");
  const error = (name: string) => state.errors?.[name];
  const full = (f: FieldDef) => !def.twoColumns || f.full || f.kind === "area";

  // Not <form action>: React would reset the fields after a failed save and the typing would be lost.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  };

  const remove = () => {
    if (!item) return;
    if (!sure) return setSure(true);
    startRemoving(async () => {
      const result = await deleteItemAction(collection, item.id);
      toast(result.message ?? "Deleted");
      onClose();
    });
  };

  return (
    <Drawer label="Editor" onClose={onClose}>
      <form onSubmit={submit}>
        <h2>
          {item ? "Edit" : "Add"} {def.one}
        </h2>
        <br />
        <div className="mgrid">
          {def.fields.map((f) =>
            f.kind === "select" ? (
              <AdminSelect key={f.name} className={full(f) ? "full" : undefined} name={f.name} label={f.label} defaultValue={value(f)} options={(f.options ?? []).map((o) => ({ value: o, label: o }))} />
            ) : (
              <label key={f.name} className={full(f) ? "full" : undefined}>
                {f.label}
                {f.kind === "area" ? (
                  <textarea name={f.name} rows={4} defaultValue={value(f)} aria-invalid={error(f.name) ? true : undefined} />
                ) : (
                  <input name={f.name} type={f.kind === "link" ? "url" : "text"} inputMode={f.kind === "link" ? "url" : undefined} defaultValue={value(f)} required={f.required} aria-invalid={error(f.name) ? true : undefined} />
                )}
                {f.hint && !error(f.name) && <small>{f.hint}</small>}
                {error(f.name) && <p className="field-error" role="alert">{error(f.name)}</p>}
              </label>
            ),
          )}
          <div className="seg full" role="radiogroup" aria-label="Visibility">
            <label>
              <input type="radio" name="live" value="0" defaultChecked={!item?.live} />
              <span>Hidden</span>
            </label>
            <label>
              <input type="radio" name="live" value="1" defaultChecked={Boolean(item?.live)} />
              <span>Published</span>
            </label>
          </div>
        </div>
        {state.message && !state.ok && <p className="field-error" role="alert">{state.message}</p>}
        <div className="act">
          <button className="p" disabled={pending}>{pending ? "Saving…" : "Save"}</button>
          <button type="button" onClick={onClose}>Cancel</button>
          {item && (
            <button type="button" className="danger" onClick={remove} disabled={removing}>
              {sure ? "Click again to delete" : "Delete"}
            </button>
          )}
        </div>
      </form>
    </Drawer>
  );
}

/** A list of one kind of item: search, publish state, order, and the drawer to add or edit. */
export function ItemManager({ collection, items, openNew }: { collection: CollectionKey; items: AnyItem[]; openNew?: boolean }) {
  const def = collections[collection];
  const toast = useToast();
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<AnyItem | "new" | null>(openNew ? "new" : null);
  const [, startMoving] = useTransition();

  const shown = items.filter((x) => {
    const r = def.row(x);
    return `${r.title}${r.sub}`.toLowerCase().includes(q.toLowerCase());
  });
  const published = items.filter((x) => x.live).length;
  const move = (id: string, direction: "up" | "down") =>
    startMoving(async () => {
      toast((await moveItemAction(collection, id, direction)).message ?? "Order updated");
    });

  return (
    <>
      <div className="top">
        <div>
          <h1>{def.label}</h1>
          <p>{items.length} items · {published} published</p>
        </div>
        <button className="p" onClick={() => setEditing("new")}>+ Add {def.one}</button>
      </div>
      <input className="search" type="search" placeholder={`Search ${def.label.toLowerCase()}`} aria-label="Search" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="box">
        {shown.map((x) => {
          const r = def.row(x);
          const at = items.indexOf(x);
          return (
            <div className="row" key={x.id}>
              <div className="th">{r.image ? <RemoteImage src={r.image} alt="" /> : r.title.charAt(0)}</div>
              <div className="info">
                <b>{r.title}</b>
                <small>{r.sub}</small>
              </div>
              <span className={`badge ${x.live ? "live" : ""}`}>{x.live ? "Published" : "Hidden"}</span>
              <button className="ib" aria-label={`Move ${r.title} up`} disabled={q !== "" || at === 0} onClick={() => move(x.id, "up")}>↑</button>
              <button className="ib" aria-label={`Move ${r.title} down`} disabled={q !== "" || at === items.length - 1} onClick={() => move(x.id, "down")}>↓</button>
              <button onClick={() => setEditing(x)}>Edit</button>
            </div>
          );
        })}
        {shown.length === 0 && <div className="row">Nothing here. Add one or change the search.</div>}
      </div>
      {editing && <ItemForm key={editing === "new" ? "new" : editing.id} collection={collection} item={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}
    </>
  );
}
