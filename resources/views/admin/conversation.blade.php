@extends('layouts.app')
@section('title', 'Conversation — Administration')

@section('content')
<section class="rf-section">
  <div class="rf-container rf-maxw-md">
    <a href="{{ route('admin.conversations') }}" class="rf-btn rf-btn-sm">← Retour</a>

    <h1 class="rf-section-title rf-title-lg rf-mt-lg">Conversation {{ strtoupper(Str::limit($conversation->uuid, 8)) }}</h1>
    <p class="rf-body">Langue : {{ strtoupper($conversation->language) }} · Statut : {{ $conversation->status }}</p>

    @if($conversation->memory->isNotEmpty())
      <h2 class="rf-admin-h2">Informations collectées</h2>
      <ul class="rf-list">
        @foreach($conversation->memory as $m)
          <li><strong>{{ $m->slot }}</strong> : {{ $m->value }}</li>
        @endforeach
      </ul>
    @endif

    <h2 class="rf-admin-h2">Transcription</h2>
    <div class="rf-transcript">
      @foreach($conversation->messages as $m)
        <div class="rf-transcript-row rf-transcript-row--{{ $m->role }}">
          <span class="rf-transcript-role">{{ strtoupper($m->role) }} @if($m->provider)({{ $m->provider }})@endif</span>
          <span class="rf-transcript-body">{{ $m->content }}</span>
        </div>
      @endforeach
    </div>
  </div>
</section>
@endsection
