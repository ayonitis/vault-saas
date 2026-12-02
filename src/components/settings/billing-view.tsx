"use client";

import { useRef, useState, type FormEvent } from "react";
import { savePlan, useCurrentPlan } from "@/lib/plan-store";
import { plans, type PlanId } from "@/lib/plans";
import { useSettings } from "@/lib/settings-store";

export function BillingView() {
  const { workspace } = useSettings();
  const current = useCurrentPlan();
  const [pending, setPending] = useState<PlanId>();
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const summary = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const next = plans.find((plan) => plan.id === pending);

  function choose(id: PlanId, button: HTMLButtonElement) {
    opener.current = button;
    setPending(id);
    setError("");
    setNotice("");
    dialog.current?.showModal();
    cancel.current?.focus();
  }

  function confirm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!next) return;
    if (!savePlan(next.id)) {
      setError("The plan could not be saved in this browser. Try again or cancel.");
      return;
    }
    setNotice(`${next.name} is now your demo plan.`);
    dialog.current?.close("saved");
  }

  return <div className="projects-page billing-page">
    <header className="projects-heading"><div><h1>Billing &amp; plans</h1><p>Compare plans for your workspace and try a different demo plan.</p></div></header>

    <section className="billing-summary" aria-labelledby="billing-current">
      <div>
        <p className="billing-workspace">{workspace.name}</p>
        <h2 id="billing-current" ref={summary} tabIndex={-1}>Current plan <span>{current.name}</span></h2>
      </div>
      <div className="billing-demo-note"><p><strong>Demo subscription</strong> Plan changes are saved in this browser. They do not start a subscription or create a charge.</p><a className="project-button billing-compare-link" href="#billing-compare">Compare plans</a></div>
      <p className="billing-notice" role="status">{notice}</p>
    </section>

    <section className="billing-comparison" aria-labelledby="billing-compare">
      <h2 id="billing-compare" tabIndex={-1}>Compare plans</h2>
      <p>Plan details are illustrative. Pricing, limits, and paid features are still being decided. All demo tools remain available on every plan.</p>
      <ul className="billing-plans" role="list">
        {plans.map((plan) => {
          const selected = plan.id === current.id;
          return <li key={plan.id} data-current={selected}>
            <div className="billing-plan-heading"><h3>{plan.name}</h3>{plan.id === "pro" && <span>Recommended</span>}</div>
            <p>{plan.summary}</p>
            <div className="billing-capabilities">
              <h4>{plan.id === "free" ? "Available in the demo" : "Planned capabilities"}</h4>
              <ul>{plan.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul>
            </div>
            {selected ? <p className="billing-current-label">Current plan</p> :
              <button className="project-button" type="button" onClick={(event) => choose(plan.id, event.currentTarget)}>Choose {plan.name}</button>}
          </li>;
        })}
      </ul>
    </section>

    <dialog ref={dialog} className="project-dialog billing-dialog" aria-labelledby="billing-confirm-title" aria-describedby="billing-confirm-detail" onClose={(event) => {
      if (event.currentTarget.returnValue === "saved" || !opener.current?.isConnected) summary.current?.focus();
      else opener.current.focus();
      event.currentTarget.returnValue = "";
      setPending(undefined);
    }}>
      <h2 id="billing-confirm-title">Switch to {next?.name}?</h2>
      <form onSubmit={confirm}>
        <p id="billing-confirm-detail">This updates the demo plan for {workspace.name}. No subscription or charge will be created.</p>
        {error && <p className="project-form-error" role="alert">{error}</p>}
        <div className="project-dialog-actions">
          <button ref={cancel} type="button" className="project-button" onClick={() => dialog.current?.close()}>Cancel</button>
          <button type="submit" className="project-button project-primary">Confirm plan change</button>
        </div>
      </form>
    </dialog>
  </div>;
}
