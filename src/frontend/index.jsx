import React, { useEffect, useState } from 'react';
import ForgeReconciler, {
  Box,
  Stack,
  Inline,
  Heading,
  Text,
  Badge,
  Lozenge,
  ProgressBar,
  SectionMessage,
  Button,
  ButtonGroup,
  Tabs,
  Tab,
  TabList,
  TabPanel,
  Tag,
  TagGroup,
  Spinner,
  Code
} from '@forge/react';
import { invoke } from '@forge/bridge';

const ContextSentinelPanel = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState(null);

  const fetchAudit = () => {
    setLoading(true);
    invoke('getAuditReport')
      .then((data) => {
        setReport(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  const handleSyncConfluence = () => {
    invoke('syncToConfluence').then((res) => {
      setSyncStatus(res.message);
    });
  };

  useEffect(() => {
    fetchAudit();
  }, []);

  if (loading) {
    return (
      <Box padding="space.200">
        <Inline space="space.100" alignBlock="center">
          <Spinner size="medium" />
          <Text>ContextSentinel is traversing Teamwork Graph & analyzing ADRs...</Text>
        </Inline>
      </Box>
    );
  }

  if (!report) {
    return (
      <Box padding="space.200">
        <Text>Failed to load audit report.</Text>
      </Box>
    );
  }

  return (
    <Box padding="space.150">
      <Stack space="space.150">
        {/* Header with Title and Confidence Badge */}
        <Inline space="space.100" spread="space-between" alignBlock="center">
          <Inline space="space.100" alignBlock="center">
            <Heading size="small">ContextSentinel AI</Heading>
            <Lozenge appearance="success">PRE-FLIGHT VERIFIED</Lozenge>
          </Inline>
          <Inline space="space.050" alignBlock="center">
            <Text>Confidence Score:</Text>
            <Badge appearance="added">{report.confidenceScore}%</Badge>
          </Inline>
        </Inline>

        {/* Confidence Progress Meter */}
        <ProgressBar value={report.confidenceScore / 100} />

        {/* Summary Alert */}
        <SectionMessage appearance="confirmation">
          <Text>{report.summary}</Text>
        </SectionMessage>

        {syncStatus && (
          <SectionMessage appearance="information">
            <Text>{syncStatus}</Text>
          </SectionMessage>
        )}

        {/* Tabs for Deep Architectural Inspection */}
        <Tabs id="sentinel-tabs">
          <TabList>
            <Tab>Teamwork Graph & ADRs</Tab>
            <Tab>Security Invariants</Tab>
            <Tab>Atlassian MCP (rovo:mcp)</Tab>
          </TabList>

          {/* TAB 1: Teamwork Graph & Confluence ADRs */}
          <TabPanel>
            <Box paddingBlock="space.100">
              <Stack space="space.100">
                <Text>
                  Associative Memory: {report.teamworkGraph.connectedNodes} nodes traversed across spaces ({report.teamworkGraph.spacesTraversed.join(', ')}).
                </Text>
                <Text>
                  Incident Recurrence Risk: {report.teamworkGraph.incidentRecurrenceRisk}
                </Text>
                
                <Heading size="xsmall">Linked Confluence Architecture Decisions:</Heading>
                {report.adrsLinked.map((adr) => (
                  <Box key={adr.id} padding="space.100" backgroundColor="color.background.neutral.subtle">
                    <Stack space="space.050">
                      <Inline space="space.100" alignBlock="center">
                        <Tag text={adr.id} />
                        <Heading size="xxsmall">{adr.title}</Heading>
                        <Lozenge appearance="success">{adr.status}</Lozenge>
                      </Inline>
                      <Text>{adr.summary}</Text>
                    </Stack>
                  </Box>
                ))}
              </Stack>
            </Box>
          </TabPanel>

          {/* TAB 2: Security & Banking Invariants */}
          <TabPanel>
            <Box paddingBlock="space.100">
              <Stack space="space.100">
                <Heading size="xsmall">7-Layer Security Perimeter Verification:</Heading>
                {report.securityInvariants.map((inv, idx) => (
                  <Box key={idx} padding="space.100" backgroundColor="color.background.neutral.subtle">
                    <Stack space="space.050">
                      <Inline space="space.100" alignBlock="center">
                        <Lozenge appearance="success">{inv.status}</Lozenge>
                        <Heading size="xxsmall">{inv.rule}</Heading>
                        <Badge appearance="primary">{inv.severity}</Badge>
                      </Inline>
                      <Text>{inv.detail}</Text>
                    </Stack>
                  </Box>
                ))}
              </Stack>
            </Box>
          </TabPanel>

          {/* TAB 3: Atlassian MCP & Rovo Tools */}
          <TabPanel>
            <Box paddingBlock="space.100">
              <Stack space="space.100">
                <Inline space="space.100" alignBlock="center">
                  <Text>Protocol: {report.mcpEngine.protocol}</Text>
                  <Lozenge appearance="inprogress">rovo:mcp ACTIVE</Lozenge>
                </Inline>
                <Text>
                  Exposed MCP tools accessible to Atlassian Rovo and external agents (Antigravity, Cursor, Claude Code):
                </Text>
                <TagGroup>
                  {report.mcpEngine.exposedTools.map((tool) => (
                    <Tag key={tool.name} text={tool.name} />
                  ))}
                </TagGroup>
                {report.mcpEngine.exposedTools.map((tool) => (
                  <Inline key={tool.name} space="space.050" alignBlock="center">
                    <Text>•</Text>
                    <Code>{tool.name}</Code>
                    <Text>: {tool.description}</Text>
                  </Inline>
                ))}
              </Stack>
            </Box>
          </TabPanel>
        </Tabs>

        {/* Action Button Controls */}
        <ButtonGroup>
          <Button appearance="primary" onClick={fetchAudit}>
            Re-Audit Ticket
          </Button>
          <Button appearance="subtle" onClick={handleSyncConfluence}>
            Sync to Confluence ADR
          </Button>
        </ButtonGroup>
      </Stack>
    </Box>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <ContextSentinelPanel />
  </React.StrictMode>
);
