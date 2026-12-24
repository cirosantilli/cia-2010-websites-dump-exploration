function _DebugTrace(message)
{
    var traceConsole = $('TraceConsole');
    if (traceConsole != null)
    {
        var debugPanel = getParent(getParent(traceConsole));
        if (debugPanel.style.display == 'none')
            debugPanel.style.display = 'block';
        Sys.Debug.trace(message);
    }
}
function _DebugTraceDump(control, message)
{
    var traceConsole = $('TraceConsole');
    if (traceConsole != null)
    {
        var debugPanel = getParent(getParent(traceConsole));
        if (debugPanel.style.display == 'none')
            debugPanel.style.display = 'block';
        Sys.Debug.traceDump(control, message);
    }
}
function _DebugFail(message)
{
    Sys.Debug.fail(message);
}
