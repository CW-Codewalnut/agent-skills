-- SYNTHETIC FIXTURE. Current-state reference.

CREATE TABLE member (
  id            BIGSERIAL   PRIMARY KEY,
  workspace_id  BIGINT      NOT NULL REFERENCES workspace(id),
  name          TEXT        NOT NULL,
  email         TEXT        NOT NULL,
  role          TEXT        NOT NULL DEFAULT 'member',  -- owner | admin | member | viewer
  status        TEXT        NOT NULL DEFAULT 'invited', -- active | deactivated | invited
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (workspace_id, email)
);

-- created_at is not unique within a workspace; bulk-invited members share a timestamp.
CREATE INDEX member_workspace_created_idx ON member (workspace_id, created_at DESC);
